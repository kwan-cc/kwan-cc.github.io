import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";

import { loadContent } from "./lib/content.mjs";
import { renderMarkdown } from "./lib/markdown.mjs";
import { articlePath, slugify, usesSubcategoryCategory } from "./lib/routes.mjs";
import { buildSearchIndex } from "./lib/search-index.mjs";
import {
  escapeHtml,
  formatDate,
  renderPage,
  renderImageCard,
  renderListItem,
  renderTemplate,
  stripMarkdown,
} from "./lib/render.mjs";

const ensureDir = (dir) => fs.mkdir(dir, { recursive: true });
const normalizeOutputPath = (value) => value.replace(/^\/+/, "");
const PAGE_SIZE = 15;
const safeSegment = (value) => {
  const slug = slugify(value ?? "");
  const fallback = slug || "section";
  const cleaned = fallback.replace(/[\\/]/g, "").replace(/\.\./g, "");
  return cleaned || "section";
};
const isDateSegment = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value);
const humanizeSegment = (value) => {
  const text = String(value ?? "").trim();
  if (!text || isDateSegment(text)) {
    return text;
  }
  const looksSlug = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(text);
  if (!looksSlug) {
    return text;
  }
  return text
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => {
      const lower = part.toLowerCase();
      return lower ? lower[0].toUpperCase() + lower.slice(1) : "";
    })
    .join(" ");
};
const renderBreadcrumbs = (entries = []) => {
  const crumbs = entries.filter(Boolean);
  if (crumbs.length === 0) {
    return "";
  }
  const parts = crumbs
    .map((crumb, index) => {
      const isLast = index === crumbs.length - 1;
      const safeLabel = escapeHtml(crumb.label ?? "");
      if (crumb.href && !isLast) {
        const safeHref = escapeHtml(crumb.href);
        return `<a class="hover:text-blue-600" href="${safeHref}">${safeLabel}</a>`;
      }
      return `<span class="text-slate-900" aria-current="page">${safeLabel}</span>`;
    })
    .join('<span class="text-slate-300">/</span>');
  return `
    <nav aria-label="Breadcrumb" class="text-xs text-slate-500">
      <div class="flex flex-wrap items-center justify-end gap-x-2 gap-y-1">${parts}</div>
    </nav>
  `;
};
const renderFooter = ({
  categories = [],
  exhibitionSubcategories = [],
  exhibitionBasePath = "/exhibitions/",
} = {}) => {
  const categoryLinks = (categories ?? [])
    .map((category) => {
      const segment = safeSegment(category.key);
      const label = escapeHtml(category.label ?? category.key);
      return `<a class="text-sm text-slate-600 hover:text-blue-600" href="/${segment}/">${label}</a>`;
    })
    .join("");
  const exhibitionLinks = (exhibitionSubcategories ?? [])
    .map((name) => {
      const segment = safeSegment(name);
      const label = escapeHtml(humanizeSegment(name));
      const base = exhibitionBasePath.endsWith("/")
        ? exhibitionBasePath
        : `${exhibitionBasePath}/`;
      return `<a class="text-sm text-slate-600 hover:text-blue-600" href="${base}${segment}/">${label}</a>`;
    })
    .join("");
  const exhibitionColumn = exhibitionLinks
    ? `
        <div class="space-y-3">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Exhibition</p>
          <nav class="grid gap-2">${exhibitionLinks}</nav>
        </div>
      `
    : "";

  return `
    <footer class="border-t border-slate-200 bg-white">
      <div class="mx-auto max-w-7xl px-2 py-12 sm:px-3 lg:px-4">
        <div class="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
          <div class="space-y-4">
            <a class="flex items-center gap-3" href="/" aria-label="Back to home">
              <img class="h-10 w-auto" src="/assets/images/Stacked%20Logo%20-%20Transparent.png" alt="Manufacturing Insights Hub logo">
              <div>
                <p class="text-sm font-semibold">Manufacturing Insights Hub</p>
                <p class="text-xs text-slate-500">Your Gateway to Manufacturing Insights and Innovations</p>
              </div>
            </a>
          </div>
          <div class="grid gap-8 md:grid-cols-2">
            <div class="space-y-3">
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Categories</p>
              <nav class="grid gap-2">${categoryLinks}</nav>
            </div>
            ${exhibitionColumn}
          </div>
        </div>
        <p class="mt-10 text-xs text-slate-400">Copyright © Manufacturing Insights Hub. All rights reserved.</p>
        <p class="mt-2 text-xs text-slate-400">Relative Platform of <a class="underline hover:text-blue-600" href="https://www.market-prospects.com/">Market Prospects</a>.</p>
      </div>
    </footer>
  `;
};
const paginateItems = (items, pageSize = PAGE_SIZE) => {
  const pages = [];
  for (let index = 0; index < items.length; index += pageSize) {
    pages.push(items.slice(index, index + pageSize));
  }
  return pages.length ? pages : [[]];
};
const buildPagePath = (basePath, page) => {
  const normalized = basePath.endsWith("/") ? basePath : `${basePath}/`;
  if (page <= 1) {
    return normalized;
  }
  return `${normalized}page/${page}/`;
};
const renderPagination = ({ basePath, currentPage, totalPages }) => {
  if (!totalPages || totalPages <= 1) {
    return "";
  }
  const prevHref = currentPage > 1 ? buildPagePath(basePath, currentPage - 1) : "";
  const nextHref =
    currentPage < totalPages ? buildPagePath(basePath, currentPage + 1) : "";
  const label = `Page ${currentPage} of ${totalPages}`;
  const prevHtml = prevHref
    ? `<a class="link-primary rounded border border-slate-200 px-3 py-1 hover:border-blue-600" href="${escapeHtml(
        prevHref
      )}">Previous</a>`
    : `<span class="rounded border border-slate-200 px-3 py-1 text-slate-400">Previous</span>`;
  const nextHtml = nextHref
    ? `<a class="link-primary rounded border border-slate-200 px-3 py-1 hover:border-blue-600" href="${escapeHtml(
        nextHref
      )}">Next</a>`
    : `<span class="rounded border border-slate-200 px-3 py-1 text-slate-400">Next</span>`;

  return `
    <nav class="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm" aria-label="Pagination">
      ${prevHtml}
      <span class="text-slate-500">${escapeHtml(label)}</span>
      ${nextHtml}
    </nav>
  `;
};
const isImageCardCategory = (value) => {
  const key = String(value ?? "").toLowerCase();
  return (
    key === "exhibition" ||
    key === "exhibitions" ||
    key === "firm news" ||
    key === "knowledge" ||
    key === "market trends"
  );
};
const categoryIntros = {
  "firm news":
    "Latest company moves, partnerships, and strategic shifts across the supply chain. Stay current on what key players are doing and why it matters.",
  knowledge:
    "Practical guides and core concepts for manufacturing professionals. Clear explanations help you apply technical knowledge with confidence.",
  "market trends":
    "Signals, shifts, and forces shaping the market. We translate data and movement into practical insight.",
};
const listTopLevelDirs = async (dir) => {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => entry.name);
};
const hashContent = (buffer) =>
  createHash("sha256").update(buffer).digest("hex").slice(0, 12);
const copyDir = async (source, destination) => {
  await ensureDir(destination);
  const entries = await fs.readdir(source, { withFileTypes: true });
  for (const entry of entries) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      await copyDir(sourcePath, destinationPath);
    } else if (entry.isFile()) {
      await fs.copyFile(sourcePath, destinationPath);
    }
  }
};

const buildAssets = async (outDir) => {
  const assetsDir = path.join(outDir, "assets");
  const files = ["site.css", "search.js", "nav.js", "toc.js", "carousel.js"];
  await fs.rm(assetsDir, { recursive: true, force: true });
  await ensureDir(assetsDir);

  const imagesSource = path.join("assets", "images");
  const imagesTarget = path.join(assetsDir, "images");
  try {
    await fs.access(imagesSource);
    await copyDir(imagesSource, imagesTarget);
  } catch (error) {
    if (error?.code !== "ENOENT") {
      throw error;
    }
  }

  const assetMap = {};

  for (const file of files) {
    const sourcePath = path.join("assets", file);
    const data = await fs.readFile(sourcePath);
    const hash = hashContent(data);
    const ext = path.extname(file);
    const base = path.basename(file, ext);
    const hashedName = `${base}.${hash}${ext}`;
    await fs.writeFile(path.join(assetsDir, hashedName), data);
    assetMap[`/assets/${file}`] = `/assets/${hashedName}`;
  }

  return assetMap;
};
const groupBy = (items, key) =>
  items.reduce((acc, item) => {
    const entryKey = item[key] || "uncategorized";
    acc[entryKey] = acc[entryKey] || [];
    acc[entryKey].push(item);
    return acc;
  }, {});
const pickRandomItems = (items, count) => {
  const pool = Array.from(items ?? []);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.max(0, count));
};
const renderNavbar = async ({ active, categories } = {}) => {
  const activeSegment = safeSegment(active ?? "");
  const navItems = (categories ?? [])
    .map((category) => {
      const segment = safeSegment(category.key);
      const label = escapeHtml(category.label ?? category.key);
      const isActive = segment && segment === activeSegment;
      const className = [
        "rounded-full border px-3 py-1 text-sm font-medium transition-colors duration-200",
        isActive
          ? "border-blue-600 bg-blue-50 text-blue-700"
          : "border-transparent text-slate-600 hover:border-blue-600 hover:text-blue-600",
      ].join(" ");
      return `<a class="${className}" href="/${segment}/">${label}</a>`;
    })
    .join("");
  return renderTemplate("navbar.html", { navItems });
};

export async function buildSite({ contentDir = "blogs", outDir = "public" } = {}) {
  await ensureDir(outDir);
  const assetMap = await buildAssets(outDir);
  const topLevelDirs = await listTopLevelDirs(contentDir);
  const items = await loadContent(contentDir);

  const enriched = items.map((item) => ({
    ...item,
    path: articlePath(item),
  }));

  const latest = enriched.slice(0, 20);
  const categoryKeys = [];
  const categorySet = new Set();
  for (const dir of topLevelDirs) {
    if (!categorySet.has(dir)) {
      categorySet.add(dir);
      categoryKeys.push(dir);
    }
  }
  for (const entry of enriched) {
    if (entry.category && !categorySet.has(entry.category)) {
      categorySet.add(entry.category);
      categoryKeys.push(entry.category);
    }
  }
  const categories = categoryKeys.map((key) => ({
    key,
    label: humanizeSegment(key),
  }));

  const isDateBased =
    topLevelDirs.length > 0 && topLevelDirs.every((dir) => isDateSegment(dir));
  const exhibitionFallbackImage = "/assets/images/Stacked%20Logo%20-%20Transparent.png";
  const featuredPool = enriched.filter((item) => {
    const key = String(item.category ?? "").toLowerCase();
    return key === "knowledge" || key === "market trends";
  });
  const featuredWithImages = featuredPool.filter((item) => item.thumbnail);
  const featuredWithoutImages = featuredPool.filter((item) => !item.thumbnail);
  const featured = [
    ...pickRandomItems(featuredWithImages, 3),
    ...pickRandomItems(featuredWithoutImages, 3),
  ].slice(0, 3);
  const renderFeaturedCard = (item, { size } = {}) => {
    if (!item) {
      return "";
    }
    const safeTitle = escapeHtml(item.title);
    const safeDate = escapeHtml(formatDate(item.date));
    const safeDescription = escapeHtml(stripMarkdown(item.description));
    const safeImage = escapeHtml(item.thumbnail || exhibitionFallbackImage || "");
    const safeFallback = escapeHtml(exhibitionFallbackImage || "");
    const fallbackAttr = safeFallback
      ? ` onerror="this.onerror=null;this.src='${safeFallback}';"`
      : "";
    const mediaClass =
      size === "main"
        ? "h-44 sm:h-56 lg:h-full"
        : "h-24 sm:h-28 md:h-32";

    return `
      <article class="group h-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-slate-300 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)] focus-within:ring-2 focus-within:ring-blue-600/25 focus-within:ring-offset-2">
        <a class="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 focus-visible:ring-offset-2" href="${item.path}">
          <div class="${mediaClass} w-full border-b border-slate-200/70 bg-slate-100">
            <img class="h-full w-full object-cover" src="${safeImage}" alt="${safeTitle}" loading="lazy"${fallbackAttr}>
          </div>
          <div class="p-3">
            <p class="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500">${safeDate}</p>
            <h3 class="mt-1 text-base font-semibold text-slate-900 leading-snug group-hover:text-slate-950 line-clamp-2">${safeTitle}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">${safeDescription}</p>
          </div>
        </a>
      </article>
    `;
  };
  const featuredSection = `
    <section class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="text-2xl font-semibold">Featured Articles</h2>
      </div>
      <div class="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-stretch">
        <div class="h-full">${renderFeaturedCard(featured[0], { size: "main" })}</div>
        <div class="grid h-full gap-4 lg:grid-rows-2">
          ${[featured[1], featured[2]]
            .map((item) => renderFeaturedCard(item, { size: "side" }))
            .join("")}
        </div>
      </div>
    </section>
    <div class="border-t border-slate-200/70"></div>
  `;
  let homeContent = featuredSection;

  if (!isDateBased && topLevelDirs.length > 0) {
    const leftCategoryOrder = ["firm news", "knowledge", "market trends"];
    const leftCategories = topLevelDirs.filter((dir) =>
      leftCategoryOrder.includes(String(dir ?? "").toLowerCase())
    );
    const sections = leftCategories
      .map((dir) => {
        const label = humanizeSegment(dir);
        const safeLabel = escapeHtml(label);
        const categorySegment = safeSegment(dir);
        const cards = enriched
          .filter((item) => item.category === dir)
          .slice(0, 6)
          .map(
            (item) =>
              `<div class="carousel-card">${renderImageCard(item, {
                fallbackImage: exhibitionFallbackImage,
                showMeta: true,
                titleLines: 2,
                descriptionLines: 2,
              })}</div>`
          )
          .join("");

        return `
          <section class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h2 class="text-2xl font-semibold">${safeLabel}</h2>
              <div class="flex items-center gap-2">
                <a class="text-sm link-primary" href="/${categorySegment}/">View all</a>
              </div>
            </div>
            <div class="carousel" data-carousel>
              <div class="carousel-track" data-carousel-track>
                ${cards}
              </div>
              <button class="carousel-arrow carousel-arrow-left" type="button" data-carousel-prev aria-label="Previous ${safeLabel}">
                <span aria-hidden="true">&lt;</span>
              </button>
              <button class="carousel-arrow carousel-arrow-right" type="button" data-carousel-next aria-label="Next ${safeLabel}">
                <span aria-hidden="true">&gt;</span>
              </button>
            </div>
          </section>
        `;
      })
      .join("");

    const exhibitionsKey = categories.find((entry) =>
      ["exhibition", "exhibitions"].includes(String(entry.key ?? "").toLowerCase())
    )?.key;
    const exhibitionsSegment = exhibitionsKey ? safeSegment(exhibitionsKey) : "exhibitions";
    const exhibitionsList = exhibitionsKey
      ? enriched
          .filter((item) => item.category === exhibitionsKey)
          .slice(0, 5)
          .map((item) => {
            const safeTitle = escapeHtml(item.title);
            const safeDate = escapeHtml(formatDate(item.date));
            const safeDescription = escapeHtml(stripMarkdown(item.description));
            const safeImage = escapeHtml(item.thumbnail || exhibitionFallbackImage || "");
            const safeFallback = escapeHtml(exhibitionFallbackImage || "");
            const fallbackAttr = safeFallback
              ? ` onerror="this.onerror=null;this.src='${safeFallback}';"`
              : "";
            return `
              <article class="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-2 shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-colors duration-200 hover:border-slate-300 focus-within:ring-2 focus-within:ring-blue-600/25 focus-within:ring-offset-2">
                <a class="flex w-full items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 focus-visible:ring-offset-2" href="${item.path}">
                  <div class="h-16 w-20 flex-shrink-0 overflow-hidden rounded-md border border-slate-200/70 bg-slate-100">
                    <img class="h-full w-full object-cover" src="${safeImage}" alt="${safeTitle}" loading="lazy"${fallbackAttr}>
                  </div>
                  <div class="min-w-0">
                    <p class="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-slate-500">${safeDate}</p>
                    <h3 class="mt-1 text-sm font-semibold text-slate-900 leading-snug group-hover:text-slate-950 line-clamp-2">${safeTitle}</h3>
                    <p class="mt-1 text-xs text-slate-600 leading-relaxed line-clamp-2">${safeDescription}</p>
                  </div>
                </a>
              </article>
            `;
          })
          .join("")
      : "";

    const rightColumn = exhibitionsList
      ? `
          <section class="space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-semibold">Exhibition</h2>
              <a class="text-xs link-primary" href="/${exhibitionsSegment}/">View all</a>
            </div>
            <div class="space-y-3">${exhibitionsList}</div>
          </section>
        `
      : "";

    homeContent = `
      <div class="space-y-10">${featuredSection}
        <div class="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,0.8fr)]">
          <div class="space-y-10">${sections}</div>
          <div class="space-y-8">${rightColumn}</div>
        </div>
      </div>
    `;
  } else {
    homeContent = `${featuredSection}
      <section class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-2xl font-semibold">Latest Articles</h2>
        </div>
        <div class="space-y-4">${latest.map(renderListItem).join("")}</div>
      </section>`;
  }

  const exhibitionKey = categories.find((entry) =>
    ["exhibition", "exhibitions"].includes(String(entry.key ?? "").toLowerCase())
  )?.key;
  const exhibitionSubcategories = exhibitionKey
    ? Array.from(
        new Set(
          enriched
            .filter((item) => item.category === exhibitionKey)
            .map((item) => item.subcategory)
            .filter(Boolean)
        )
      ).sort((left, right) => {
        const preferredSubcategoryOrder = [
          "asia",
          "americas",
          "europe",
          "africa",
          "middle east",
          "oceania",
        ];
        const orderIndex = new Map(
          preferredSubcategoryOrder.map((name, index) => [name, index])
        );
        const leftKey = String(left).toLowerCase();
        const rightKey = String(right).toLowerCase();
        const leftRank = orderIndex.has(leftKey) ? orderIndex.get(leftKey) : Infinity;
        const rightRank = orderIndex.has(rightKey) ? orderIndex.get(rightKey) : Infinity;
        if (leftRank !== rightRank) {
          return leftRank - rightRank;
        }
        return leftKey.localeCompare(rightKey);
      })
    : [];
  const exhibitionBasePath = exhibitionKey
    ? `/${safeSegment(exhibitionKey)}/`
    : "/exhibitions/";
  const footer = renderFooter({
    categories,
    exhibitionSubcategories,
    exhibitionBasePath,
  });
  const homeBody = await renderTemplate("home.html", {
    navbar: await renderNavbar({ categories }),
    homeContent,
    breadcrumbs: renderBreadcrumbs(),
  });

  const homeHtml = await renderPage({
    title: "Manufacturing Insights Hub",
    description: "Your Gateway to Manufacturing Insights and Innovations",
    body: homeBody,
    canonical: "/",
    assets: assetMap,
    footer,
  });

  await fs.writeFile(path.join(outDir, "index.html"), homeHtml);

  for (const category of categories) {
    const scoped = enriched.filter((item) => item.category === category.key);
    const usesSubcategory = usesSubcategoryCategory(category.key);
    const categoryLabel = category.label ?? category.key;
    const safeCategoryLabel = escapeHtml(categoryLabel);
    const categorySegment = safeSegment(category.key);
    let subgroups = {};
    let subcategoryMenu = "";
    let subcategoryMenuBottom = "";
    let layoutClass = "space-y-10";
    const preferredSubcategoryOrder = [
      "asia",
      "americas",
      "europe",
      "africa",
      "middle east",
      "oceania",
    ];
    const orderIndex = new Map(
      preferredSubcategoryOrder.map((name, index) => [name, index])
    );
    const buildSubcategoryMenu = () => {
      const subItems = Object.entries(subgroups)
        .sort(([left], [right]) => {
          const leftKey = String(left).toLowerCase();
          const rightKey = String(right).toLowerCase();
          const leftRank = orderIndex.has(leftKey) ? orderIndex.get(leftKey) : Infinity;
          const rightRank = orderIndex.has(rightKey) ? orderIndex.get(rightKey) : Infinity;
          if (leftRank !== rightRank) {
            return leftRank - rightRank;
          }
          return leftKey.localeCompare(rightKey);
        })
        .map(([name, list]) => {
          const segment = safeSegment(name);
          const nameLabel = humanizeSegment(name);
          const safeName = escapeHtml(nameLabel);
          return `<a class="link-primary block rounded-md border border-slate-200 px-3 py-2 text-sm hover:border-blue-600" href="/${categorySegment}/${segment}/">${safeName} (${list.length})</a>`;
        })
        .join("");

      if (!subItems) {
        return "";
      }

      return `
        <aside class="space-y-4 lg:sticky lg:top-24">
          <h2 class="text-sm font-semibold uppercase tracking-wide text-slate-500">Subcategories</h2>
          <nav class="space-y-2">${subItems}</nav>
        </aside>
      `;
    };
    const buildSubcategoryMenuBottom = () => {
      const menu = buildSubcategoryMenu();
      if (!menu) {
        return "";
      }
      return `
        <div class="mt-8">
          ${menu.replace(
            /<aside class="space-y-4 lg:sticky lg:top-24">/, 
            '<aside class="space-y-4">'
          )}
        </div>
      `;
    };

    if (usesSubcategory) {
      subgroups = groupBy(scoped, "subcategory");
      subcategoryMenu = buildSubcategoryMenu();
      if (subcategoryMenu) {
        layoutClass = "grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]";
      }
    }

    const categoryBasePath = `/${categorySegment}/`;
    const pagedCategoryItems = paginateItems(scoped, PAGE_SIZE);

    for (const [index, pageItems] of pagedCategoryItems.entries()) {
      const pageNumber = index + 1;
      const latestList = `<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${pageItems
        .map((item) =>
          renderImageCard(item, {
            fallbackImage: exhibitionFallbackImage,
            showMeta: true,
            titleLines: 2,
            descriptionLines: 2,
          })
        )
        .join("")}</div>`;
      const pageLabel = `Page ${pageNumber}`;
      const listTitle = pageNumber === 1 ? "Latest" : pageLabel;
      const pagination = renderPagination({
        basePath: categoryBasePath,
        currentPage: pageNumber,
        totalPages: pagedCategoryItems.length,
      });
      const breadcrumbs = renderBreadcrumbs([
        { label: "Home", href: "/" },
        { label: categoryLabel, href: pageNumber > 1 ? categoryBasePath : null },
      ]);

       const categoryIntroText =
         categoryIntros[String(category.key ?? "").toLowerCase()] ?? "";
       const categoryIntro = categoryIntroText
         ? `<p class="mt-3 text-base text-slate-600">${escapeHtml(categoryIntroText)}</p>`
         : "";

       const hubBody = await renderTemplate("hub.html", {
         navbar: await renderNavbar({ active: category.key, categories }),
         title: safeCategoryLabel,
         listTitle,
         subcategoryMenu,
         layoutClass,
         latestList,
         pagination,
         breadcrumbs,
         categoryIntro,
         subcategoryMenuBottom,
       });

      const hubTitle =
        pageNumber === 1
          ? `${categoryLabel} | Manufacturing Insights Hub`
          : `${categoryLabel} | ${pageLabel} | Manufacturing Insights Hub`;
      const hubDescription =
        pageNumber === 1
          ? `Latest ${categoryLabel} research items`
          : `Latest ${categoryLabel} research items - ${pageLabel}`;
      const pagePathValue = buildPagePath(categoryBasePath, pageNumber);

      const hubHtml = await renderPage({
        title: hubTitle,
        description: hubDescription,
        body: hubBody,
        canonical: pagePathValue,
        assets: assetMap,
        footer,
      });

      const hubDir = path.join(outDir, normalizeOutputPath(pagePathValue));
      await ensureDir(hubDir);
      await fs.writeFile(path.join(hubDir, "index.html"), hubHtml);
    }

    if (usesSubcategory) {
      for (const [name, list] of Object.entries(subgroups)) {
        const segment = safeSegment(name);
        const nameLabel = humanizeSegment(name);
        const safeName = escapeHtml(nameLabel);
        const subcategoryBasePath = `/${categorySegment}/${segment}/`;
        const pagedSubcategoryItems = paginateItems(list, PAGE_SIZE);
        const isImageCardList = isImageCardCategory(category.key);
        const listLayoutClass = isImageCardList
          ? "grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]"
          : "space-y-6";
        const listSubcategoryMenu =
          isImageCardList && subcategoryMenu
            ? buildSubcategoryMenu()
            : "";
        const listSubcategoryMenuBottom = "";

        for (const [index, pageItems] of pagedSubcategoryItems.entries()) {
          const pageNumber = index + 1;
          const listItems = `<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${pageItems
            .map((item) =>
              renderImageCard(item, {
                fallbackImage: exhibitionFallbackImage,
                showMeta: true,
                titleLines: 2,
                descriptionLines: 2,
              })
            )
            .join("")}</div>`;
          const pageLabel = `Page ${pageNumber}`;
          const pagination = renderPagination({
            basePath: subcategoryBasePath,
            currentPage: pageNumber,
            totalPages: pagedSubcategoryItems.length,
          });
          const breadcrumbs = renderBreadcrumbs([
            { label: "Home", href: "/" },
            { label: categoryLabel, href: `/${categorySegment}/` },
            { label: nameLabel, href: pageNumber > 1 ? subcategoryBasePath : null },
          ]);
        const listBody = await renderTemplate("list.html", {
          navbar: await renderNavbar({ active: category.key, categories }),
          title: safeName,
          items: listItems,
          subcategoryMenu: listSubcategoryMenu,
          subcategoryMenuBottom: listSubcategoryMenuBottom,
          layoutClass: listLayoutClass,
          pagination,
          breadcrumbs,
        });

          const listTitle =
            pageNumber === 1
              ? `${nameLabel} | ${categoryLabel}`
              : `${nameLabel} | ${categoryLabel} | ${pageLabel}`;
          const listDescription =
            pageNumber === 1
              ? `Latest ${nameLabel} items`
              : `Latest ${nameLabel} items - ${pageLabel}`;
          const pagePathValue = buildPagePath(subcategoryBasePath, pageNumber);

          const listHtml = await renderPage({
            title: listTitle,
            description: listDescription,
            body: listBody,
            canonical: pagePathValue,
            assets: assetMap,
            footer,
          });

          const listDir = path.join(outDir, normalizeOutputPath(pagePathValue));
          await ensureDir(listDir);
          await fs.writeFile(path.join(listDir, "index.html"), listHtml);
        }
      }
    }
  }

  for (const item of enriched) {
    const { html, toc } = renderMarkdown(item.content);
    const tocHtml = toc
      .map(
        (section) => `
          <li>
            <a data-toc-link="${section.id}" class="hover:text-blue-600" href="#${section.id}">${escapeHtml(
              section.text
            )}</a>
          </li>`
      )
      .join("");

    const safeTitle = escapeHtml(item.title);
    const safeDate = escapeHtml(formatDate(item.date));
    const safeDescription = escapeHtml(stripMarkdown(item.description));

    const siblings = enriched.filter(
      (entry) => entry.category === item.category && entry.subcategory === item.subcategory
    );
    const siblingIndex = siblings.findIndex((entry) => entry.path === item.path);
    const prevItem = siblingIndex >= 0 ? siblings[siblingIndex + 1] : null;
    const nextItem = siblingIndex >= 0 ? siblings[siblingIndex - 1] : null;
    const prevNextHtml = prevItem || nextItem
      ? `
          <nav class="mt-12 border-t border-slate-200 pt-6">
            <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div class="sm:w-1/2">
                ${prevItem
                  ? `<a class="group inline-flex flex-col gap-1 text-sm" href="${prevItem.path}">
                      <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">[Previous Article]</span>
                      <span class="font-semibold text-slate-900 group-hover:text-blue-600">${escapeHtml(
                        prevItem.title
                      )}</span>
                    </a>`
                  : ""}
              </div>
              <div class="sm:w-1/2 sm:text-right">
                ${nextItem
                  ? `<a class="group inline-flex flex-col gap-1 text-sm" href="${nextItem.path}">
                      <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">[Next Articles]</span>
                      <span class="font-semibold text-slate-900 group-hover:text-blue-600">${escapeHtml(
                        nextItem.title
                      )}</span>
                    </a>`
                  : ""}
              </div>
            </div>
          </nav>
        `
      : "";

    const body = await renderTemplate("article.html", {
      navbar: await renderNavbar({ active: item.category, categories }),
      title: safeTitle,
      date: safeDate,
      description: safeDescription,
      toc: tocHtml,
      content: html,
      prevNext: prevNextHtml,
      breadcrumbs: renderBreadcrumbs([
        { label: "Home", href: "/" },
        item.category
          ? {
              label: humanizeSegment(item.category),
              href: `/${safeSegment(item.category)}/`,
            }
          : null,
        item.subcategory
          ? {
              label: humanizeSegment(item.subcategory),
              href: `/${safeSegment(item.category)}/${safeSegment(item.subcategory)}/`,
            }
          : null,
        { label: item.title },
      ]),
    });

    const pageHtml = await renderPage({
      title: `${item.title} | Manufacturing Insights Hub`,
      description: item.description,
      body,
      canonical: item.path,
      assets: assetMap,
      footer,
    });

    const pageDir = path.join(outDir, normalizeOutputPath(item.path));
    await ensureDir(pageDir);
    await fs.writeFile(path.join(pageDir, "index.html"), pageHtml);
  }

  const searchIndex = buildSearchIndex(enriched);
  await fs.writeFile(
    path.join(outDir, "search-index.json"),
    JSON.stringify(searchIndex, null, 2)
  );

  const sitemapSource = path.join("static", "sitemap.xml");
  const sitemapTarget = path.join(outDir, "sitemap.xml");
  try {
    await fs.access(sitemapSource);
    await fs.copyFile(sitemapSource, sitemapTarget);
  } catch (error) {
    if (error?.code !== "ENOENT") {
      throw error;
    }
  }

}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildSite();
}
