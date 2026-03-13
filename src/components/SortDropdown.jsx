export default function SortDropdown({ sortBy, setSortBy }) {
  return (
    <select
  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
  aria-label="Sort products"
  className="border rounded-lg px-3 py-2"
>

      <option value="price_asc">Price: Low → High</option>
      <option value="price_desc">Price: High → Low</option>
      <option value="name_asc">Name: A → Z</option>
      <option value="name_desc">Name: Z → A</option>
    </select>
  );
}
