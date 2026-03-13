export default function FilterSidebar({
  categories,
  selectedCategories,
  setSelectedCategories,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  clearFilters,
}) {
  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-xl font-bold mb-4">Filters</h2>

      <div>
        <h3 className="font-semibold mb-2">Category</h3>
        {categories.map((cat) => (
          <label key={cat} className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={selectedCategories.includes(cat)}
              onChange={() => toggleCategory(cat)}
              aria-label={`Filter category ${cat}`}
            />
            {cat}
          </label>
        ))}
      </div>

      <div className="mt-6">
  <h3 className="font-semibold mb-2">Price Range</h3>

  <div className="grid grid-cols-2 gap-3">
    <div>
      <label htmlFor="minPrice" className="text-sm font-medium">
        Min Price
      </label>
      <input
        id="minPrice"
        type="number"
        value={minPrice}
        onChange={(e) => setMinPrice(Number(e.target.value))}
        className="w-full border rounded-lg p-2"
        placeholder="0"
      />
    </div>

    <div>
      <label htmlFor="maxPrice" className="text-sm font-medium">
        Max Price
      </label>
      <input
        id="maxPrice"
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
        className="w-full border rounded-lg p-2"
        placeholder="5000"
      />
    </div>
  </div>
</div>


      <button
        onClick={clearFilters}
        className="mt-4 w-full bg-red-500 text-white py-2 rounded-xl hover:bg-red-600"
      >
        Clear Filters
      </button>
    </div>
  );
}
