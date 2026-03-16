const mongoose = require("mongoose");
const Product = require("../models/Product");
require("dotenv").config();

const products = [
  { name: "Wireless Headphones", description: "Premium noise-cancelling wireless headphones with 30hr battery life.", price: 79.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", category: "Electronics", stock: 50, rating: 4.5 },
  { name: "Running Shoes", description: "Lightweight and comfortable running shoes for everyday use.", price: 59.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", category: "Fashion", stock: 30, rating: 4.3 },
  { name: "Leather Backpack", description: "Stylish genuine leather backpack perfect for work and travel.", price: 89.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", category: "Bags", stock: 20, rating: 4.7 },
  { name: "Smart Watch", description: "Feature-packed smartwatch with health tracking and notifications.", price: 129.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", category: "Electronics", stock: 40, rating: 4.6 },
  { name: "Sunglasses", description: "UV400 protection polarized sunglasses with stylish design.", price: 34.99, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500", category: "Fashion", stock: 60, rating: 4.2 },
  { name: "Coffee Maker", description: "12-cup programmable coffee maker with built-in grinder.", price: 49.99, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500", category: "Home", stock: 25, rating: 4.4 },
  { name: "Yoga Mat", description: "Non-slip premium yoga mat with alignment lines.", price: 29.99, image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500", category: "Sports", stock: 45, rating: 4.5 },
  { name: "Desk Lamp", description: "LED desk lamp with adjustable brightness and USB charging port.", price: 39.99, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500", category: "Home", stock: 35, rating: 4.3 },
];

mongoose.connect(process.env.MONGODB_URI, { family: 4 }).then(async () => {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("✅ Products seeded successfully!");
  process.exit();
}).catch((err) => { console.error(err); process.exit(1); });