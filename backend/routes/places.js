import express from "express";
import Place from "../models/Place.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import Booking from "../models/Booking.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const place = await Place.create({ ...req.body, owner: req.user.id });
    res.json({ message: "Place added successfully", place });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const { location } = req.query;

    let query = {};
    if (location) {
      query.location = { $regex: new RegExp(location, "i") }; // case-insensitive search
    }

    const places = await Place.find(query)
      .populate("category", "name")
      .populate("subcategory", "name")
      .populate("owner", "username email mobile");

      const placesWithRatings = await Promise.all(
      places.map(async (place) => {
        const reviews = await Booking.find({ place: place._id, rating: { $gt: 0 } });
        const avgRating =
          reviews.length > 0
            ? reviews.reduce((a, b) => a + b.rating, 0) / reviews.length
            : 0;

        return { ...place.toObject(), avgRating };
      })
    );

    res.json({ success: true, places: placesWithRatings });
  } catch (error) {
    console.error("Error fetching places:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const place = await Place.findById(req.params.id)
      .populate("owner category subcategory");

    if (!place) {
      return res.status(404).json({ success: false, message: "Place not found" });
    }

    res.json({ success: true, place });
  } catch (err) {
    console.error("Error fetching place by ID:", err);
    res.status(500).json({ success: false, message: "Failed to fetch place" });
  }
});

router.get("/owner/:ownerId", async (req, res) => {
  const places = await Place.find({ owner: req.params.ownerId });
  res.json(places);
});

router.delete("/:id", async (req, res) => {
  await Place.findByIdAndDelete(req.params.id);
  res.json({ message: "Place deleted" });
});

export default router;
