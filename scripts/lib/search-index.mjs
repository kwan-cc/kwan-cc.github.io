import { articlePath } from "./routes.mjs";
import { stripMarkdown } from "./render.mjs";

const buildSearchIndex = (items) => {
  return items.map((item) => ({
    title: item.title,
    description: stripMarkdown(item.description),
    category: item.category,
    subcategory: item.subcategory,
    path: articlePath(item),
  }));
};

export { buildSearchIndex };
