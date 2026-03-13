export function filterProducts(products, selectedCategories, minPrice, maxPrice) {
  return products.filter((p) => {
    const categoryMatch =
      selectedCategories.length === 0 || selectedCategories.includes(p.category);

    const priceMatch = p.price >= minPrice && p.price <= maxPrice;

    return categoryMatch && priceMatch;
  });
}

export function sortProducts(products, sortBy) {
  const sorted = [...products];

  if (sortBy === "price_asc") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "price_desc") sorted.sort((a, b) => b.price - a.price);
  if (sortBy === "name_asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === "name_desc") sorted.sort((a, b) => b.name.localeCompare(a.name));

  return sorted;
}
