import React from "react";

function CategoryFilter({ categories, setCategory }) {
  return (
    <div className="flex justify-center gap-4 mb-6">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
