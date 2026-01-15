import React from "react";
import Carousel from "./Carousel";
import { productsData } from "./productsData";

export default function Home({ cart, onAddToCart, onPageChange }) {
  // Show first 8 products on home page (2 rows of 4)
  const featuredProducts = productsData.slice(0, 8);

  return (
    <div className="min-h-full bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50">
      {/* Carousel */}
      <Carousel />

      {/* Featured Products Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-8 text-center">Featured Products</h2>
        <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition transform hover:scale-105 cursor-pointer">
              <div 
                onClick={() => onPageChange("ProductDetails", product.id)}
                className="relative overflow-hidden rounded-xl mb-4"
              >
                <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-xl hover:scale-110 transition" />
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
        </main>

        {/* View All Products Button */}
        <div className="flex justify-center">
          <button
            onClick={() => onPageChange("Products")}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition text-lg"
          >
            View All Products
          </button>
        </div>
      </div>
    </div>
  );
}
