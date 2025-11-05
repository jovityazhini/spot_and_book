import express from "express";
import Place from "../models/Place.js";

const router = express.Router();

// Get unique categories for a location
router.get("/user/:location", async (req, res) => {
  try {
    const { location } = req.params;
    console.log("Fetching categories for:", location);
    const places = await Place.find({ location });

    if (!places.length)
      return res.json({ success: true, categories: [] });

    const categories = [...new Set(places.map(p => p.category))].map(name => ({ name }));
    res.json({ success: true, categories });
  } catch (err) {
    console.error("Error fetching categories:", err);
    res.status(500).json({ success: false, message: "Error fetching categories" });
  }
});

export default router;
