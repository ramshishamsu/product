import React from "react";

function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-32 h-32 object-cover mb-4 rounded" />
      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 mb-2">${product.price}</p>
      <p className="text-sm text-blue-500">{product.category}</p>
    </div>
  );
}

export default ProductCard;
