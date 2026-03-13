import { describe, test, expect } from "vitest";
import { filterProducts, sortProducts } from "./productUtils";

describe("productUtils", () => {
  const products = [
    { id: 1, name: "A", price: 100, category: "Electronics" },
    { id: 2, name: "B", price: 200, category: "Fashion" },
    { id: 3, name: "C", price: 300, category: "Electronics" },
  ];

  test("filters by category", () => {
    const result = filterProducts(products, ["Electronics"], 0, 1000);
    expect(result.length).toBe(2);
  });

  test("filters by price range", () => {
    const result = filterProducts(products, [], 150, 250);
    expect(result.length).toBe(1);
  });

  test("sorts by price ascending", () => {
    const result = sortProducts(products, "price_asc");
    expect(result[0].price).toBe(100);
  });
});
