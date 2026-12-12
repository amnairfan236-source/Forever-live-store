import mongoose from "mongoose";
import dotenv from "dotenv";
import productModel from "./models/productModel.js";
import { products } from "../frontend/src/assets/assets.js";

dotenv.config();

const normalizeImages = (img) => {
  const arr = Array.isArray(img) ? img : [img];
  return arr
    .map((entry) => {
      if (typeof entry === "string") return entry.trim();
      if (entry && typeof entry.default === "string") return entry.default;
      return "";
    })
    .filter(Boolean);
};

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const formatted = products.map((item) => ({
    name: item.name,
    description: item.description,
    price: Number(item.price),
    image: normalizeImages(item.image),
    category: item.category,
    subCategory: item.subCategory,
    sizes: item.sizes || ["M", "L"],
    bestseller: Boolean(item.bestseller),
    date: item.date || Date.now(),
  }));

  await productModel.deleteMany({});
  await productModel.insertMany(formatted);
  console.log(`Seeded ${formatted.length} products with direct URLs`);
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});