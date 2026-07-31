require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Category = require("../models/Category");
const Product = require("../models/Product");

const categoriesData = [
  { name: "electronics", description: "Gadgets, devices, and accessories" },
  { name: "jewelery", description: "Rings, necklaces, and other jewelry" },
  { name: "men's clothing", description: "Clothing and apparel for men" },
  { name: "women's clothing", description: "Clothing and apparel for women" },
];

const productsData = [
  {
    title: "Wireless Bluetooth Headphones",
    description: "Over-ear headphones with noise cancellation and 20h battery life.",
    price: 59.99,
    image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg",
    categoryName: "electronics",
    rating: { rate: 4.3, count: 210 },
  },
  {
    title: "Smart Fitness Watch",
    description: "Tracks heart rate, sleep, and workouts with a week-long battery.",
    price: 89.5,
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
    categoryName: "electronics",
    rating: { rate: 4.1, count: 152 },
  },
  {
    title: "Sterling Silver Pendant Necklace",
    description: "Minimalist pendant necklace, hypoallergenic sterling silver.",
    price: 34.0,
    image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
    categoryName: "jewelery",
    rating: { rate: 4.6, count: 89 },
  },
  {
    title: "Men's Slim Fit Casual Shirt",
    description: "Breathable cotton-blend shirt, slim fit, machine washable.",
    price: 24.99,
    image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg",
    categoryName: "men's clothing",
    rating: { rate: 4.0, count: 133 },
  },
  {
    title: "Women's Casual Summer Dress",
    description: "Lightweight floral dress, perfect for warm-weather days.",
    price: 39.99,
    image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg",
    categoryName: "women's clothing",
    rating: { rate: 4.4, count: 176 },
  },
];

const seed = async () => {
  await connectDB();

  console.log("Clearing existing products and categories...");
  await Product.deleteMany({});
  await Category.deleteMany({});

  console.log("Inserting categories...");
  const insertedCategories = await Category.insertMany(categoriesData);
  const categoryMap = insertedCategories.reduce((map, cat) => {
    map[cat.name] = cat._id;
    return map;
  }, {});

  console.log("Inserting products...");
  const productsToInsert = productsData.map(({ categoryName, ...rest }) => ({
    ...rest,
    category: categoryMap[categoryName],
  }));
  await Product.insertMany(productsToInsert);

  console.log("Seed complete.");
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
