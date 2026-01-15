import React, { useState } from "react";
import { productsData } from "./productsData";

export default function Products({ onAddToCart, onPageChange }) {
  const [displayed, setDisplayed] = useState(8);

  const loadMore = () => {
    setDisplayed((prev) => Math.min(prev + 4, productsData.length));
  };

  const visibleProducts = productsData.slice(0, displayed);
  const hasMore = displayed < productsData.length;

  return (
    <div className="min-h-full bg-gradient-to-b from-blue-50 via-indigo-50 to-purple-50">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-12 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-2">All Products</h1>
          <p className="text-blue-100">Browse our complete collection of premium products</p>
        </div>
      </div>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition transform hover:scale-105 cursor-pointer"
            >
              <div 
                onClick={() => onPageChange("ProductDetails", product.id)}
                className="relative overflow-hidden rounded-xl mb-4 cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover hover:scale-110 transition"
                />
                <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
                  {product.category}
                </div>
              </div>
              <h2 
                onClick={() => onPageChange("ProductDetails", product.id)}
                className="text-lg font-semibold text-gray-800 mb-2 cursor-pointer hover:text-blue-600 transition"
              >
                {product.name}
              </h2>
              <p className="text-2xl font-bold text-blue-600 mb-3">₹{product.price}</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onPageChange("ProductDetails", product.id)}
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 rounded-xl hover:shadow-lg transition font-semibold text-sm"
                >
                  View
                </button>
                <button
                  onClick={() => onAddToCart(product)}
                  className="bg-gray-200 text-gray-800 py-2 rounded-xl hover:bg-gray-300 transition font-semibold text-sm"
                >
                  Add Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="flex justify-center">
            <button
              onClick={loadMore}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-lg"
            >
              Load More Products
            </button>
          </div>
        )}

        {/* No More Products Message */}
        {!hasMore && displayed > 0 && (
          <div className="text-center py-8">
            <p className="text-gray-600 text-lg font-semibold">
              ✓ All {productsData.length} products loaded
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
