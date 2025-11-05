import express from "express";
import Place from "../models/Place.js";

const router = express.Router();

// Get places by category and location
router.get("/category/:category/:location", async (req, res) => {
  try {
    const { category, location } = req.params;
    const places = await Place.find({ category, location });

    res.json({ success: true, places });
  } catch (err) {
    console.error("Error fetching places by category:", err);
    res.status(500).json({ success: false, message: "Error fetching places" });
  }
});

export default router;
