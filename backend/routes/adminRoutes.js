// backend/routes/adminRoutes.js
import express from "express";
import bcrypt from "bcryptjs";
import Category from "../models/Category.js";
import Subcategory from "../models/SubCategory.js";
import User from "../models/User.js";
import Place from "../models/Place.js";

const router = express.Router();

/* GET categories with place counts */
router.get("/categories", async (req, res) => {
  try {
    const agg = await Place.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]);
    const ids = agg.map(a => a._id);
    const categories = await Category.find({ _id: { $in: ids } });

    const result = categories.map(cat => {
      const entry = agg.find(a => String(a._id) === String(cat._id));
      return { ...cat.toObject(), count: entry?.count || 0 };
    });

    res.json({ success: true, categories: result });
  } catch (err) {
    console.error("Error /admin/categories:", err);
    res.status(500).json({ success: false, message: "Failed to load categories" });
  }
});

/* GET places by category */
router.get("/places/:categoryId", async (req, res) => {
  try {
    const { categoryId } = req.params;
    const places = await Place.find({ category: categoryId })
      .populate("owner", "username email mobile role")
      .populate("subcategory", "name")
      .populate("category", "name");
    res.json({ success: true, places });
  } catch (err) {
    console.error("Error /admin/places/:categoryId:", err);
    res.status(500).json({ success: false, message: "Failed to load places" });
  }
});
/* POST add-all (Category + Subcategory + Owner + Place) */
router.post("/add-all", async (req, res) => {
  try {
    const {
      categoryName,
      subcategoryName,
      ownerName,
      ownerEmail,
      ownerPhone,
      locationName,
      locationAddress,
      locationCity,
      description,   // NEW
  price,         // NEW
  image_url      // already added
    } = req.body;

    if (
      !categoryName ||
      !subcategoryName ||
      !ownerName ||
      !ownerEmail ||
      !locationName ||
      !locationCity ||
      !locationAddress ||
      !image_url //validate image too
    ) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // 1. Category
    let category = await Category.findOne({ name: categoryName });
    if (!category) {
      category = await Category.create({
        name: categoryName,
        image_url:
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80",
      });
    }

    // 2. Subcategory
    let subcategory = await Subcategory.findOne({ name: subcategoryName, category: category._id });
    if (!subcategory) {
      subcategory = await Subcategory.create({ name: subcategoryName, category: category._id });
    }

    // 3. Owner
    let owner = await User.findOne({ email: ownerEmail });
    if (!owner) {
      owner = await User.create({
        username: ownerName,
        email: ownerEmail,
        mobile: ownerPhone,
        password: "owner123",
        role: "Owner",
      });
    }

    // 4. Place
    const place = await Place.create({
      name: locationName,
      category: category._id,
      subcategory: subcategory._id,
      owner: owner._id,
      address: locationAddress,
      location: locationCity,
      description: "Newly added place by admin",
      available: true,
      description: description || "Newly added place by admin",
      price: typeof price === "number" ? price : (Number(price) || 0),
      image_url: image_url || undefined
    });

    res.json({
      success: true,
      message: "All entities added successfully",
      category,
      subcategory,
      owner,
      place,
    });
  } catch (err) {
    console.error("Error /admin/add-all:", err);
    res.status(500).json({ success: false, message: "Failed to add data" });
  }
});


/* GET all owners */
router.get("/owners", async (req, res) => {
  try {
    const owners = await User.find({ role: "Owner" }).select("username email mobile");
    res.json({ success: true, owners });
  } catch (err) {
    console.error("Error /admin/owners:", err);
    res.status(500).json({ success: false, message: "Failed to load owners" });
  }
});

/* GET all normal users (excluding owners/admins) */
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({ role: { $nin: ["Owner", "Admin"] } }).select(
      "username email mobile role location"
    );
    res.json({ success: true, users });
  } catch (err) {
    console.error("Error /admin/users:", err);
    res.status(500).json({ success: false, message: "Failed to load users" });
  }
});

/* DELETE place */
router.delete("/place/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const place = await Place.findByIdAndDelete(id);
    if (!place) return res.status(404).json({ success: false, message: "Place not found" });
    res.json({ success: true, message: "Place deleted successfully" });
  } catch (err) {
    console.error("Error deleting place:", err);
    res.status(500).json({ success: false, message: "Failed to delete place" });
  }
});

/*DELETE owner + their places */
router.delete("/owner/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const owner = await User.findByIdAndDelete(id);
    if (!owner) return res.status(404).json({ success: false, message: "Owner not found" });
    await Place.deleteMany({ owner: id });
    res.json({ success: true, message: "Owner and their places deleted" });
  } catch (err) {
    console.error("Error deleting owner:", err);
    res.status(500).json({ success: false, message: "Failed to delete owner" });
  }
});

/* DELETE user */
router.delete("/user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ success: false, message: "Failed to delete user" });
  }
});

export default router;
