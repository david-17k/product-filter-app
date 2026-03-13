import { useEffect, useMemo, useState } from "react";
import FilterSidebar from "./components/FilterSidebar";
import ProductCard from "./components/ProductCard";
import SortDropdown from "./components/SortDropdown";
import { filterProducts, sortProducts } from "./utils/productUtils";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState("price_asc");
  const buildQuery = () => {
  const params = new URLSearchParams();

  if (selectedCategories.length > 0) {
    params.set("category", selectedCategories.join(","));
  }
  params.set("minPrice", String(minPrice));
  params.set("maxPrice", String(maxPrice));
  params.set("sortBy", sortBy);

  return params.toString();
};

const loadFromQuery = () => {
  const params = new URLSearchParams(window.location.search);

  const cat = params.get("category");
  const min = params.get("minPrice");
  const max = params.get("maxPrice");
  const sort = params.get("sortBy");

  if (cat) setSelectedCategories(cat.split(","));
  if (min) setMinPrice(Number(min));
  if (max) setMaxPrice(Number(max));
  if (sort) setSortBy(sort);
};
useEffect(() => {
  loadFromQuery();
}, []);
useEffect(() => {
  const query = buildQuery();
  window.history.replaceState(null, "", `?${query}`);
}, [selectedCategories, minPrice, maxPrice, sortBy]);
useEffect(() => {
  const state = { selectedCategories, minPrice, maxPrice, sortBy };
  localStorage.setItem("productFilters", JSON.stringify(state));
}, [selectedCategories, minPrice, maxPrice, sortBy]);
useEffect(() => {
  const saved = localStorage.getItem("productFilters");
  if (saved) {
    const parsed = JSON.parse(saved);
    setSelectedCategories(parsed.selectedCategories || []);
    setMinPrice(parsed.minPrice ?? 0);
    setMaxPrice(parsed.maxPrice ?? 5000);
    setSortBy(parsed.sortBy || "price_asc");
  }
}, []);

 
  // Fetch products
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:3001/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  const filtered = useMemo(() => {
    const f = filterProducts(products, selectedCategories, minPrice, maxPrice);
    return sortProducts(f, sortBy);
  }, [products, selectedCategories, minPrice, maxPrice, sortBy]);

  const clearFilters = () => {
    setSelectedCategories([]);
    setMinPrice(0);
    setMaxPrice(5000);
  };

  // Load filters from URL
useEffect(() => {
  const params = new URLSearchParams(window.location.search);

  const category = params.get("category");
  const min = params.get("minPrice");
  const max = params.get("maxPrice");
  const sort = params.get("sortBy");

  if (category) setSelectedCategories(category.split(","));
  if (min) setMinPrice(Number(min));
  if (max) setMaxPrice(Number(max));
  if (sort) setSortBy(sort);
}, []);
useEffect(() => {
  const params = new URLSearchParams();

  if (selectedCategories.length > 0) {
    params.set("category", selectedCategories.join(","));
  }

  params.set("minPrice", String(minPrice));
  params.set("maxPrice", String(maxPrice));
  params.set("sortBy", sortBy);

  window.history.replaceState(null, "", `?${params.toString()}`);
}, [selectedCategories, minPrice, maxPrice, sortBy]);
useEffect(() => {
  localStorage.setItem(
    "productFilters",
    JSON.stringify({ selectedCategories, minPrice, maxPrice, sortBy })
  );
}, [selectedCategories, minPrice, maxPrice, sortBy]);
useEffect(() => {
  const saved = localStorage.getItem("productFilters");
  if (saved) {
    const parsed = JSON.parse(saved);
    setSelectedCategories(parsed.selectedCategories || []);
    setMinPrice(parsed.minPrice ?? 0);
    setMaxPrice(parsed.maxPrice ?? 5000);
    setSortBy(parsed.sortBy || "price_asc");
  }
}, []);


  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">
        🛒 Product Listing
      </h1>

      <div className="flex justify-end mb-4">
        <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-1">
          <FilterSidebar
            categories={categories}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            minPrice={minPrice}
            maxPrice={maxPrice}
            setMinPrice={setMinPrice}
            setMaxPrice={setMaxPrice}
            clearFilters={clearFilters}
          />
        </div>

        <div className="md:col-span-3">
          {loading && <p className="text-center">⏳ Loading products...</p>}
          {error && <p className="text-center text-red-500">❌ {error}</p>}

          {!loading && !error && filtered.length === 0 && (
            <p className="text-center text-gray-500">
              🚫 No products found for selected filters.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
