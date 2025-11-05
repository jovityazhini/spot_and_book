import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.put("/update-location", async (req, res) => {
  try {
    const { location, id } = req.body;
    console.log("Received request to update location:", { id, location });

    if (!id || !location) {
      console.log("Missing id or location");
      return res.status(400).json({ message: "Missing id or location" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { location },
      { new: true }
    );

    if (!updatedUser) {
      console.log("User not found for ID:", id);
      return res.status(404).json({ message: "User not found" });
    }

    console.log("Location updated for user:", updatedUser);
    res.json({ message: "Location updated", user: updatedUser });

  } catch (err) {
    console.error("Error updating location:", err);
    res.status(500).json({ message: "Error updating location", error: err.message });
  }
});

export default router;
