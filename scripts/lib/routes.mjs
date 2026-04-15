const slugify = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const usesSubcategoryCategory = (category) => {
  const slug = slugify(category ?? "");
  return slug === "exhibition" || slug === "exhibitions";
};

const articlePath = ({ category, subcategory, title, slug }) => {
  const categorySlug = slugify(category ?? "");
  const articleSlug = slug ? slugify(slug) : slugify(title ?? "");

  if (usesSubcategoryCategory(category)) {
    const subcategorySlug = slugify(subcategory ?? "");
    if (subcategorySlug) {
      return `/${categorySlug}/${subcategorySlug}/${articleSlug}/`;
    }
  }

  return `/${categorySlug}/${articleSlug}/`;
};

export { articlePath, slugify, usesSubcategoryCategory };
