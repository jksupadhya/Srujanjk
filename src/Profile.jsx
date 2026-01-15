import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Edit2, Save, X, Heart, ShoppingBag, LogOut, Settings } from "lucide-react";

export default function Profile({ onPageChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street, New York, NY 10001",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "USA",
  });

  const [editData, setEditData] = useState(profileData);

  const orderHistory = [
    { id: 1, date: "Jan 10, 2026", items: 2, total: "₹8,500", status: "Delivered" },
    { id: 2, date: "Jan 8, 2026", items: 1, total: "₹4,500", status: "Delivered" },
    { id: 3, date: "Jan 5, 2026", items: 3, total: "₹12,000", status: "In Transit" },
  ];

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData);
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-12 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">My Profile</h1>
          <p className="text-indigo-100">Manage your account and preferences</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              {/* Profile Header */}
              <div className="flex items-start justify-between mb-8 pb-6 border-b-2 border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white">
                    <User size={40} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">{profileData.name}</h2>
                    <p className="text-gray-600">{profileData.email}</p>
                  </div>
                </div>
                {!isEditing && (
                  <button
                    onClick={handleEdit}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-lg hover:shadow-lg transition flex items-center gap-2"
                  >
                    <Edit2 size={20} />
                    <span className="hidden sm:inline">Edit Profile</span>
                  </button>
                )}
              </div>

              {/* Profile Information */}
              {!isEditing ? (
                <div className="space-y-6">
                  {/* Contact Info */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Mail className="text-indigo-600" size={20} />
                        <div>
                          <p className="text-gray-600 text-sm">Email</p>
                          <p className="text-gray-800 font-semibold">{profileData.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="text-indigo-600" size={20} />
                        <div>
                          <p className="text-gray-600 text-sm">Phone</p>
                          <p className="text-gray-800 font-semibold">{profileData.phone}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Address Info */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Address</h3>
                    <div className="flex items-start gap-3">
                      <MapPin className="text-indigo-600 mt-1" size={20} />
                      <div>
                        <p className="text-gray-600 text-sm">Delivery Address</p>
                        <p className="text-gray-800 font-semibold">{profileData.address}</p>
                        <p className="text-gray-600 text-sm mt-1">
                          {profileData.city}, {profileData.state} {profileData.zipCode}, {profileData.country}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Edit Form */
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={editData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={editData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={editData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Country</label>
                      <input
                        type="text"
                        name="country"
                        value={editData.country}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                      <input
                        type="text"
                        name="address"
                        value={editData.address}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        value={editData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">State</label>
                      <input
                        type="text"
                        name="state"
                        value={editData.state}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Zip Code</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={editData.zipCode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={handleSave}
                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition flex items-center justify-center gap-2"
                    >
                      <Save size={20} />
                      Save Changes
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-50 transition flex items-center justify-center gap-2"
                    >
                      <X size={20} />
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order History */}
            <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <ShoppingBag className="text-indigo-600" size={28} />
                Order History
              </h3>
              <div className="space-y-4">
                {orderHistory.map((order) => (
                  <div key={order.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-indigo-400 transition">
                    <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
                      <div>
                        <p className="text-gray-600 text-sm">Order #{order.id}</p>
                        <p className="text-gray-800 font-semibold">{order.date}</p>
                        <p className="text-gray-600 text-sm">{order.items} items</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-indigo-600">{order.total}</p>
                        <p className={`text-sm font-semibold ${order.status === "Delivered" ? "text-green-600" : "text-blue-600"}`}>
                          {order.status}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Account Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="text-indigo-600" size={24} />
                    <div>
                      <p className="text-gray-600 text-sm">Total Orders</p>
                      <p className="text-2xl font-bold text-gray-800">12</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-100 to-red-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Heart className="text-pink-600" size={24} />
                    <div>
                      <p className="text-gray-600 text-sm">Wishlist Items</p>
                      <p className="text-2xl font-bold text-gray-800">5</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="text-green-600" size={24} />
                    <div>
                      <p className="text-gray-600 text-sm">Total Spent</p>
                      <p className="text-2xl font-bold text-gray-800">₹45K</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Settings & Actions */}
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-3">
              <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg transition text-gray-700 font-semibold">
                <Settings size={20} className="text-indigo-600" />
                Account Settings
              </button>
              <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg transition text-gray-700 font-semibold">
                <Heart size={20} className="text-pink-600" />
                My Wishlist
              </button>
              <button
                onClick={() => onPageChange("Home")}
                className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg transition text-gray-700 font-semibold"
              >
                <ShoppingBag size={20} className="text-purple-600" />
                Continue Shopping
              </button>
              <button className="w-full flex items-center gap-3 p-3 hover:bg-red-100 rounded-lg transition text-red-600 font-semibold mt-4 border-t-2 border-gray-200 pt-4">
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
