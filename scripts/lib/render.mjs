import fs from "node:fs/promises";

const templatesDir = new URL("../../templates/", import.meta.url);
const readTemplate = async (name) =>
  fs.readFile(new URL(name, templatesDir), "utf8");

const escapeHtml = (value) => {
  const input = String(value ?? "");

  return input.replace(/[&<>"']/g, (match) => {
    switch (match) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return match;
    }
  });
};

export { escapeHtml };

const stripMarkdown = (value) => {
  const input = String(value ?? "");

  return input
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/^\s{0,3}#+\s+/gm, "")
    .replace(/^\s{0,3}>\s+/gm, "")
    .replace(/^\s{0,3}[-*+]\s+/gm, "")
    .replace(/^\s{0,3}\d+\.\s+/gm, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

export { stripMarkdown };

const formatDate = (value) => {
  if (!value) {
    return "";
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return String(value);
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(parsed);
};

export { formatDate };

export async function renderTemplate(name, data = {}) {
  const template = await readTemplate(name);
  return Object.entries(data).reduce((output, [key, value]) => {
    const replacement = value ?? "";
    return output.replace(new RegExp(`{{${key}}}`, "g"), replacement);
  }, template);
}

export const renderListItem = (item) => {
  const safeTitle = escapeHtml(item.title);
  const safeDate = escapeHtml(formatDate(item.date));
  const safeDescription = escapeHtml(stripMarkdown(item.description));

  return `
    <article class="py-4 border-b border-slate-200">
      <h3 class="text-xl font-semibold"><a class="link-primary hover:underline" href="${item.path}">${safeTitle}</a></h3>
      <p class="text-sm text-slate-500">${safeDate}</p>
      <p class="mt-2 text-slate-700 line-clamp-2">${safeDescription}</p>
    </article>
  `;
};

export const renderImageCard = (
  item,
  {
    fallbackImage,
    showMeta = false,
    titleLines = 2,
    descriptionLines = 2,
  } = {}
) => {
  const safeTitle = escapeHtml(item.title);
  const safeDate = escapeHtml(formatDate(item.date));
  const safeDescription = escapeHtml(stripMarkdown(item.description));
  const safeImage = escapeHtml(item.thumbnail || fallbackImage || "");
  const safeFallback = escapeHtml(fallbackImage || "");
  const fallbackAttr = safeFallback
    ? ` onerror="this.onerror=null;this.src='${safeFallback}';"`
    : "";
  const titleClamp = `line-clamp-${Math.max(1, titleLines)}`;
  const descriptionClamp = `line-clamp-${Math.max(1, descriptionLines)}`;

  return `
    <article class="group h-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-slate-300 hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)] focus-within:ring-2 focus-within:ring-blue-600/25 focus-within:ring-offset-2">
      <a class="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 focus-visible:ring-offset-2" href="${item.path}">
        <div class="h-32 sm:h-36 lg:h-40 w-full border-b border-slate-200/70 bg-slate-100">
          <img class="h-full w-full object-cover" src="${safeImage}" alt="${safeTitle}" loading="lazy"${fallbackAttr}>
        </div>
        <div class="flex-1 p-4">
          ${showMeta ? `<p class="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500">${safeDate}</p>` : ""}
          <h3 class="text-base font-semibold text-slate-900 leading-snug group-hover:text-slate-950 ${titleClamp}">${safeTitle}</h3>
          ${showMeta ? `<p class="mt-2 text-sm text-slate-600 leading-relaxed ${descriptionClamp}">${safeDescription}</p>` : ""}
        </div>
      </a>
    </article>
  `;
};

export async function renderPage({
  title,
  description,
  body,
  canonical,
  assets,
  footer,
} = {}) {
  return wrapWithBase({
    title: title ?? "",
    description: description ?? "",
    body: body ?? "",
    canonical: canonical ?? "",
    assets,
    footer,
  });
}

const applyAssetMap = (html, assets) => {
  if (!assets) {
    return html;
  }
  return Object.entries(assets).reduce((output, [from, to]) => {
    return output.replaceAll(from, to);
  }, html);
};

export async function wrapWithBase({
  title,
  description,
  body,
  canonical,
  assets,
  footer,
} = {}) {
  const base = await readTemplate("base.html");
  const safeTitle = escapeHtml(title ?? "");
  const safeDescription = escapeHtml(description ?? "");
  const safeBody = body ?? "";
  const safeCanonical = escapeHtml(canonical ?? "");
  const safeFooter = footer ?? "";

  const shell = base
    .replace(/{{title}}/g, safeTitle)
    .replace(/{{description}}/g, safeDescription)
    .replace(/{{canonical}}/g, safeCanonical)
    .replace(/{{footer}}/g, safeFooter);

  const withAssets = applyAssetMap(shell, assets);
  return withAssets.replace(/{{body}}/g, safeBody);
}
