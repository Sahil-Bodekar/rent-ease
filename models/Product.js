import mongoose from "mongoose";
import { CATEGORIES } from "@/lib/categories";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, enum: CATEGORIES, required: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    monthlyRent: { type: Number, required: true, min: 1 },
    deposit: { type: Number, required: true, min: 0 },
    tenures: { type: [Number], default: [3, 6, 12] },
    stock: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", productSchema);
