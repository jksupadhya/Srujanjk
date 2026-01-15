import React, { useState } from "react";
import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Products from "./Products";
import ProductDetails from "./ProductDetails";
import SearchPage from "./SearchPage";
import Cart from "./Cart";
import Login from "./Login";
import Profile from "./Profile";
import Footer from "./Footer";
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const handlePageChange = (page, productId = null) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const renderPage = () => {
    switch (currentPage) {
      case "Home":
        return <Home cart={cart} onAddToCart={addToCart} onPageChange={handlePageChange} />;
      case "About":
        return <About />;
      case "Products":
        return <Products onAddToCart={addToCart} onPageChange={handlePageChange} />;
      case "ProductDetails":
        return <ProductDetails productId={selectedProductId} onPageChange={handlePageChange} onAddToCart={addToCart} />;
      case "Search":
        return <SearchPage searchQuery={searchQuery} onPageChange={handlePageChange} onAddToCart={addToCart} />;
      case "Cart":
        return <Cart cart={cart} onRemoveFromCart={removeFromCart} onPageChange={handlePageChange} />;
      case "Login":
        return <Login onPageChange={handlePageChange} />;
      case "Profile":
        return <Profile onPageChange={handlePageChange} />;
      case "Contact":
        return (
          <div className="min-h-full bg-gradient-to-b from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center py-12">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent mb-4">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                For any inquiries or support, please reach out to us:
              </p>
              <div className="space-y-3 text-gray-700">
                <p><strong>Email:</strong> support@veluxkicks.com</p>
                <p><strong>Phone:</strong> +1 (800) 123-4567</p>
                <p><strong>Address:</strong> 123 Commerce Street, Business City, BC 12345</p>
              </div>
            </div>
          </div>
        );
      default:
        return <Home cart={cart} onAddToCart={addToCart} onPageChange={handlePageChange} />;
    }
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header with Navigation */}
      <Header 
        currentPage={currentPage} 
        onPageChange={handlePageChange}
        onSearch={(query) => {
          setSearchQuery(query);
          handlePageChange("Search");
        }}
        cartCount={cart.length}
      />

      {/* Page Content - grows to fill available space */}
      <div className="flex-grow">
        {renderPage()}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}