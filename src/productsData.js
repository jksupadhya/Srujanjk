import SHOE1 from "./SHOE1.jpg";
import WhatsApp1 from "./WhatsApp Image 2026-01-13 at 7.57.38 PM.jpeg";
import WhatsApp2 from "./WhatsApp Image 2026-01-13 at 7.57.39 PM (1).jpeg";
import WhatsApp3 from "./WhatsApp Image 2026-01-13 at 7.57.39 PM.jpeg";
import WhatsApp4 from "./WhatsApp Image 2026-01-13 at 7.57.40 PM.jpeg";

const imageArray = [SHOE1, WhatsApp1, WhatsApp2, WhatsApp3, WhatsApp4];

export const productsData = [
  { id: 1, name: "Air Max Pro Runner", price: 55000, image: imageArray[0], category: "Electronics", reviews: [{ user: "John Doe", rating: 5, comment: "Great shoes for running!", images: [imageArray[1], imageArray[2]] }, { user: "Jane Smith", rating: 4, comment: "Comfortable and stylish.", images: [imageArray[3]] }] },
  { id: 2, name: "Classic White Sneakers", price: 2500, image: imageArray[1], category: "Shoes", reviews: [{ user: "Alice", rating: 5, comment: "Perfect for everyday wear.", images: [] }] },
  { id: 3, name: "Comfort Home Slippers", price: 30000, image: imageArray[2], category: "Shoes", reviews: [{ user: "Bob", rating: 4, comment: "Very cozy at home.", images: [imageArray[0]] }] },
  { id: 4, name: "Executive Leather Shoes", price: 4000, image: imageArray[3], category: "Shoes", reviews: [{ user: "Charlie", rating: 5, comment: "Excellent quality for work.", images: [imageArray[4], imageArray[1]] }] },
  { id: 5, name: "Athletic Performance Shoes", price: 55000, image: imageArray[4], category: "Shoes", reviews: [{ user: "Diana", rating: 4, comment: "Good for sports activities.", images: [] }] },
  { id: 6, name: "Summer Sandals", price: 2100, image: imageArray[0], category: "Shoes", reviews: [{ user: "Eve", rating: 5, comment: "Light and comfortable for summer.", images: [imageArray[2]] }] },
  { id: 7, name: "Urban Street Style", price: 45000, image: imageArray[1], category: "Shoes", reviews: [{ user: "Frank", rating: 4, comment: "Stylish for city walks.", images: [imageArray[3], imageArray[4]] }] },
  { id: 8, name: "Memory Foam Slippers", price: 2650, image: imageArray[2], category: "Shoes", reviews: [{ user: "Grace", rating: 5, comment: "Super comfortable memory foam.", images: [] }] },
  { id: 9, name: "Winter Boots", price: 8500, image: imageArray[3], category: "Shoes", reviews: [{ user: "Henry", rating: 4, comment: "Keeps feet warm in winter.", images: [imageArray[0]] }] },
  { id: 10, name: "Casual Loafers", price: 5200, image: imageArray[4], category: "Shoes", reviews: [{ user: "Ivy", rating: 5, comment: "Great for casual outings.", images: [imageArray[1], imageArray[2], imageArray[3]] }] },
  { id: 11, name: "Canvas High Tops", price: 3500, image: imageArray[0], category: "Shoes", reviews: [{ user: "Jack", rating: 4, comment: "Retro style and comfortable.", images: [] }] },
  { id: 12, name: "Leather Dress Shoes", price: 9500, image: imageArray[1], category: "Shoes", reviews: [{ user: "Kate", rating: 5, comment: "Elegant and durable.", images: [imageArray[4]] }] },
];
