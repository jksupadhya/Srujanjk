const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Mock Database
const products = [
  { id: 1, name: "Air Max Pro Runner", price: 55000, category: "Electronics", stock: 50 },
  { id: 2, name: "Classic White Sneakers", price: 2500, category: "Shoes", stock: 100 },
  { id: 3, name: "Comfort Home Slippers", price: 30000, category: "Shoes", stock: 75 },
  { id: 4, name: "Executive Leather Shoes", price: 4000, category: "Shoes", stock: 60 },
  { id: 5, name: "Athletic Performance Shoes", price: 55000, category: "Shoes", stock: 80 },
  { id: 6, name: "Summer Sandals", price: 2100, category: "Shoes", stock: 90 },
  { id: 7, name: "Urban Street Style", price: 45000, category: "Shoes", stock: 40 },
  { id: 8, name: "Memory Foam Slippers", price: 2650, category: "Shoes", stock: 70 },
  { id: 9, name: "Winter Boots", price: 8500, category: "Shoes", stock: 55 },
  { id: 10, name: "Casual Loafers", price: 5200, category: "Shoes", stock: 65 },
  { id: 11, name: "Canvas High Tops", price: 3500, category: "Shoes", stock: 85 },
  { id: 12, name: "Leather Dress Shoes", price: 9500, category: "Shoes", stock: 45 },
];

let orders = [];
let users = [];
let reviews = []; // New reviews array

// ============= PRODUCT ENDPOINTS =============

// GET all products
app.get('/api/products', (req, res) => {
  res.json({
    success: true,
    data: products,
    count: products.length
  });
});

// GET single product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

//  REVIEW ENDPOINTS 

// GET reviews for a product
app.get('/api/products/:id/reviews', (req, res) => {
  const productId = parseInt(req.params.id);
  const productReviews = reviews.filter(r => r.productId === productId);
  res.json({
    success: true,
    data: productReviews,
    count: productReviews.length
  });
});

// POST a new review
app.post('/api/products/:id/reviews', (req, res) => {
  const productId = parseInt(req.params.id);
  const { user, rating, comment, images } = req.body;

  if (!user || !rating || !comment) {
    return res.status(400).json({ success: false, message: 'User, rating, and comment are required' });
  }

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  const newReview = {
    id: reviews.length + 1,
    productId,
    user,
    rating: parseInt(rating),
    comment,
    images: images || [],
    createdAt: new Date()
  };

  reviews.push(newReview);

  res.status(201).json({
    success: true,
    message: 'Review added successfully',
    data: newReview
  });
});

// ============= SEARCH ENDPOINTS =============
app.get('/api/search', (req, res) => {
  const query = req.query.q?.toLowerCase();
  
  if (!query) {
    return res.status(400).json({ success: false, message: 'Search query required' });
  }

  const results = products.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );

  res.json({
    success: true,
    data: results,
    count: results.length,
    query
  });
});

// ============= CART ENDPOINTS =============

// Create/Update cart
app.post('/api/cart', (req, res) => {
  const { items } = req.body;

  if (!Array.isArray(items)) {
    return res.status(400).json({ success: false, message: 'Items must be an array' });
  }

  const cartTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.round(cartTotal * 0.18);
  const grandTotal = cartTotal + tax;

  res.json({
    success: true,
    data: {
      items,
      subtotal: cartTotal,
      tax,
      total: grandTotal,
      itemCount: items.length
    }
  });
});

// ============= ORDER ENDPOINTS =============

// Place order
app.post('/api/orders', (req, res) => {
  const { userId, items, total, address } = req.body;

  if (!userId || !items || !total) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const order = {
    id: orders.length + 1,
    userId,
    items,
    total,
    address,
    status: 'Pending',
    createdAt: new Date(),
    estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) // 5 days
  };

  orders.push(order);

  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    data: order
  });
});

// GET user orders
app.get('/api/orders/:userId', (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.params.userId);
  res.json({
    success: true,
    data: userOrders,
    count: userOrders.length
  });
});

// ============= USER AUTHENTICATION ENDPOINTS =============

// Register user
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields required' });
  }

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }

  const user = {
    id: users.length + 1,
    name,
    email,
    password, // In real app, use bcrypt to hash
    createdAt: new Date()
  };

  users.push(user);

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: { id: user.id, name, email }
  });
});

// Login user
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      token: `token_${user.id}_${Date.now()}`
    }
  });
});

// ============= WISHLIST ENDPOINTS =============

let wishlists = {};

// Add to wishlist
app.post('/api/wishlist/:userId/:productId', (req, res) => {
  const { userId, productId } = req.params;

  if (!wishlists[userId]) {
    wishlists[userId] = [];
  }

  if (!wishlists[userId].includes(parseInt(productId))) {
    wishlists[userId].push(parseInt(productId));
  }

  res.json({
    success: true,
    message: 'Added to wishlist',
    data: wishlists[userId]
  });
});

// Get wishlist
app.get('/api/wishlist/:userId', (req, res) => {
  const wishlistIds = wishlists[req.params.userId] || [];
  const wishlistItems = products.filter(p => wishlistIds.includes(p.id));

  res.json({
    success: true,
    data: wishlistItems,
    count: wishlistItems.length
  });
});

// ============= STATISTICS ENDPOINTS =============

// Get store statistics
app.get('/api/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      totalProducts: products.length,
      totalOrders: orders.length,
      totalUsers: users.length,
      totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
      totalStock: products.reduce((sum, p) => sum + p.stock, 0)
    }
  });
});

// ============= ERROR HANDLING =============

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// ============= START SERVER =============

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`\n✅ Server running on http://localhost:${PORT}`);
  console.log(`\n📝 Available Endpoints:`);
  console.log(`   GET    /api/products`);
  console.log(`   GET    /api/products/:id`);
  console.log(`   GET    /api/products/:id/reviews`);
  console.log(`   POST   /api/products/:id/reviews`);
  console.log(`   GET    /api/search?q=query`);
  console.log(`   POST   /api/cart`);
  console.log(`   POST   /api/orders`);
  console.log(`   GET    /api/orders/:userId`);
  console.log(`   POST   /api/auth/register`);
  console.log(`   POST   /api/auth/login`);
  console.log(`   POST   /api/wishlist/:userId/:productId`);
  console.log(`   GET    /api/wishlist/:userId`);
  console.log(`   GET    /api/stats\n`);
});
