import mongoose from "mongoose";

const placeSchema = new mongoose.Schema({
  name: String,
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" }, // changed to ref
  subcategory: { type: mongoose.Schema.Types.ObjectId, ref: "Subcategory" }, // optional
  location: String, // city
  address: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  price: Number,
  description: String,
  available: { type: Boolean, default: true },
   image_url: {
    type: String,
    default:
      "https://images.unsplash.com/photo-1557682257-2f9c37a3a5f3?auto=format&fit=crop&w=500&q=80",
  },
  avgRating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("Place", placeSchema);
