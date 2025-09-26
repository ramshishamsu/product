import React, { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import CategoryFilter from "./components/CategoryFilter";
import productsData from "./data/products.json";

function App() {
  const [products, setProducts] = useState(productsData);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    if (category === "All") {
      setProducts(productsData);
    } else {
      setProducts(productsData.filter(p => p.category === category));
    }
  }, [category]);

  const categories = ["All", ...new Set(productsData.map(p => p.category))];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Product Store</h1>
      <CategoryFilter categories={categories} setCategory={setCategory} />
      <ProductList products={products} />
    </div>
  );
}

export default App;

