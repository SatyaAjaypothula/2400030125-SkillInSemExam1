import React, { useState } from "react";

// Predefined array of products
const products = [
  { name: "Notebook", price: 60, category: "Stationery" },
  { name: "Pen", price: 10, category: "Stationery" },
  { name: "Backpack", price: 750, category: "Bags" },
  { name: "Laptop", price: 45000, category: "Electronics" },
  { name: "Headphones", price: 1500, category: "Electronics" },
  { name: "Tote Bag", price: 300, category: "Bags" },
];

const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = 
    selectedCategory === "All"
      ? products
      : products.filter(p => p.category === selectedCategory);

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h2>Product Listing</h2>
      <label>
        Filter by Category: {" "}
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          {categories.map(cat =>
            <option key={cat} value={cat}>{cat}</option>
          )}
        </select>
      </label>
      <ul style={{ marginTop: 20 }}>
        {filteredProducts.map((p, idx) => (
          <li key={idx}>
            <b>{p.name}</b> - ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
