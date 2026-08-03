import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

import { slugify, usesSubcategoryCategory } from "./routes.mjs";

const walkMarkdown = async (dir) => {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const resolvedPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await walkMarkdown(resolvedPath)));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(resolvedPath);
    }
  }

  return files;
};

const extractFirstImage = (value) => {
  const text = String(value ?? "");
  const markdownRegex = /!\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g;
  const htmlRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  const markdownMatch = markdownRegex.exec(text);
  const htmlMatch = htmlRegex.exec(text);

  if (!markdownMatch && !htmlMatch) {
    return "";
  }

  if (markdownMatch && htmlMatch) {
    return markdownMatch.index <= htmlMatch.index
      ? markdownMatch[1]
      : htmlMatch[1];
  }

  return (markdownMatch ?? htmlMatch)[1];
};

const normalizeContent = (filePath, rootDir, data, content) => {
  const relativePath = path.relative(rootDir, filePath);
  const pathSegments = relativePath.split(path.sep);
  const rawCategory = data.category ?? pathSegments[0] ?? "";
  const category = rawCategory.trim() ? rawCategory : "uncategorized";
  const shouldUseSubcategory = usesSubcategoryCategory(category);
  const rawSubcategory = data.subcategory ?? (shouldUseSubcategory ? pathSegments[1] ?? "" : "");
  const subcategory = shouldUseSubcategory
    ? rawSubcategory.trim()
      ? rawSubcategory
      : "general"
    : "";
  const filename = path.basename(filePath, ".md");
  const title = data.title ?? filename;
  const slugSource = data.slug ?? title;
  const slugText = typeof slugSource === "string" ? slugSource.trim() : String(slugSource ?? "").trim();
  let slug = slugify(slugText);
  if (!slug) {
    const fallback = slugText || filename || "entry";
    slug = encodeURIComponent(fallback);
  }
  const normalizeDate = (value) => {
    if (value instanceof Date) {
      return value.toISOString();
    }

    if (typeof value === "string") {
      return value;
    }

    return "";
  };

  return {
    category,
    subcategory,
    slug,
    title,
    date: normalizeDate(data.date),
    description: data.description ?? data.summary ?? "",
    content,
    thumbnail: extractFirstImage(content),
  };
};

const loadContent = async (rootDir) => {
  const files = await walkMarkdown(rootDir);
  files.sort();
  const items = [];

  for (const filePath of files) {
    const source = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(source);
    items.push(normalizeContent(filePath, rootDir, data, content));
  }

  items.sort((a, b) => {
    const aTime = Date.parse(a.date);
    const bTime = Date.parse(b.date);

    if (Number.isNaN(aTime)) return Number.isNaN(bTime) ? 0 : 1;
    if (Number.isNaN(bTime)) return -1;
    return bTime - aTime;
  });
  return items;
};

export { loadContent };
