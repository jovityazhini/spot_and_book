import express from "express";
import Booking from "../models/Booking.js";
import Place from "../models/Place.js"; 
import Category from "../models/Category.js";
import Subcategory from "../models/SubCategory.js";
import User from "../models/User.js";
const router = express.Router();


router.get("/places/:ownerId", async (req, res) => {
  try {
    const { ownerId } = req.params;
    const places = await Place.find({ owner: ownerId })
      .populate("category", "name")
      .populate("subcategory", "name")
      .populate("owner", "username email mobile")
      .sort({ createdAt: -1 });

    const placesWithRatings = await Promise.all(
      places.map(async (place) => {
        const reviews = await Booking.find({
          place: place._id,
          rating: { $gt: 0 },
        });

        const reviewCount = reviews.length;
        const avgRating =
          reviewCount > 0
            ? reviews.reduce((sum, b) => sum + b.rating, 0) / reviewCount
            : 0;

        return {
          ...place.toObject(),
          avgRating: Number(avgRating.toFixed(1)), // round to 1 decimal
          reviewCount,
        };
      })
    );

    res.json({
      success: true,
      data: placesWithRatings,
      message: places.length
        ? "Places fetched successfully"
        : "No places found",
    });
  } catch (err) {
    console.error("Error fetching owner places:", err);
    res.status(500).json({ success: false, message: "Failed to fetch owner places" });
  }
});

router.get("/bookings/:ownerId", async (req, res) => {
  try {
    const { ownerId } = req.params;

    const bookings = await Booking.find()
      .populate({
        path: "place",
        populate: { path: "owner", select: "username email" },
      })
      .populate("user", "username email")
      .sort({ createdAt: -1 });

    const ownerBookings = bookings.filter(
      (b) => b.place?.owner?._id.toString() === ownerId
    );

    

    res.json({ success: true, data: ownerBookings });
  } catch (err) {
    console.error("Error fetching owner bookings:", err);
    res.status(500).json({ success: false, message: "Failed to fetch bookings" });
  }
});

router.post("/add-place", async (req, res) => {
  try {
    const {
      categoryName,
      subcategoryName,
      ownerEmail,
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
    console.error("Error /owner/add-place:", err);
    res.status(500).json({ success: false, message: "Failed to add data" });
  }
});

router.put("/bookings/:bookingId/status", async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;

    if (!["Pending", "Confirmed", "Cancelled"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    )
      .populate("place", "name")
      .populate("user", "username email");

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.json({ success: true, message: "Booking updated successfully", data: booking });
  } catch (err) {
    console.error("Error updating booking:", err);
    res.status(500).json({ success: false, message: "Failed to update booking" });
  }
});


router.get("/pending-count/:ownerId", async (req, res) => {
  try {
    const { ownerId } = req.params;

    const bookings = await Booking.find()
      .populate({
        path: "place",
        populate: { path: "owner", select: "_id" },
      });

    const count = bookings.filter(
      (b) => b.status === "Pending" && b.place?.owner?._id.toString() === ownerId
    ).length;

    res.json({ success: true, count });
  } catch (err) {
    console.error("Error fetching pending count:", err);
    res.status(500).json({ success: false, message: "Failed to fetch pending count" });
  }
});

export default router;
