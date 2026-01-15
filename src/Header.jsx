import React, { useState } from "react";
import { ShoppingCart, Search, User, LogOut, Settings } from "lucide-react";

export default function Header({ currentPage, onPageChange, onSearch, cartCount }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  const userProfile = {
    name: "John Doe",
    email: "john@example.com",
    avatar: require('./WhatsApp Image 2026-01-13 at 7.57.38 PM.jpeg'),
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput);
      setSearchInput("");
    }
  };

  return (
    <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="px-6 py-3 flex justify-between items-center gap-6">
        {/* Logo and Navigation */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src={require('./SHOE1.jpg')}
              alt="VELUX KICKS Logo"
              className="w-10 h-10 rounded-full border-2 border-white object-cover"
            />
            <span className="text-lg font-bold hidden sm:inline">VELUX KICKS</span>
          </div>

          {/* Navigation Menu */}
          <nav className="flex gap-4">
            {["Home", "About", "Products", "Contact"].map((page) => (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`font-semibold text-sm transition px-3 py-2 rounded ${
                  currentPage === page
                    ? "bg-white text-blue-600"
                    : "text-white hover:bg-blue-500"
                }`}
              >
                {page}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Side - Search, Cart, and Profile */}
        <div className="flex items-center gap-4">
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center bg-white text-gray-800 px-3 py-2 rounded-lg">
            <input
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="bg-transparent outline-none w-32 text-sm"
            />
            <button type="submit" className="cursor-pointer hover:text-gray-600 transition">
              <Search size={18} />
            </button>
          </form>
          <button
            onClick={() => onPageChange("Cart")}
            className="flex items-center gap-2 bg-blue-500 px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition font-semibold"
          >
            <ShoppingCart size={20} />
            <span>{cartCount}</span>
          </button>
          
          <button
            onClick={() => onPageChange("Login")}
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg hover:shadow-lg transition font-semibold"
          >
            <User size={20} />
            <span>Login</span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 bg-blue-500 px-3 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-7 h-7 rounded-full border border-white"
              />
              <User size={18} />
            </button>

            {/* Dropdown Menu */}
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white text-gray-800 rounded-lg shadow-xl py-2 z-50">
                {/* Profile Info */}
                <div className="px-4 py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={userProfile.avatar}
                      alt={userProfile.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{userProfile.name}</p>
                      <p className="text-xs text-gray-600">{userProfile.email}</p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <button 
                  onClick={() => {
                    onPageChange("Profile");
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 transition"
                >
                  <User size={16} />
                  <span>My Profile</span>
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 transition">
                  <Settings size={16} />
                  <span>Settings</span>
                </button>
                <div className="border-t border-gray-200 my-1"></div>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-red-600 transition">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
