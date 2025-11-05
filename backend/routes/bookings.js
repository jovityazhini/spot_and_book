import express from "express";
import Booking from "../models/Booking.js";
import Place from "../models/Place.js";

const router = express.Router();

/* =====================================================
   🟢 CREATE BOOKING (After Payment)
===================================================== */
router.post("/", async (req, res) => {
  try {
    const { userId, placeId, date, time, hours, specialRequirements, paymentId } = req.body;

    if (!userId || !placeId || !date || !time || !hours) {
      return res.status(400).json({ success: false, message: "Missing booking details" });
    }

    const booking = await Booking.create({
      user: userId,
      place: placeId,
      date,
      time,
      hours,
      specialRequirements,
      paymentId,
      status: "Pending",
    });

    res.json({ success: true, message: "Booking successful", booking });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ success: false, message: "Failed to create booking" });
  }
});

/* =====================================================
   🟢 GET USER BOOKINGS
===================================================== */
router.get("/user/:id", async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.id })
      .populate("place")
      .populate("user", "username email");

    res.json({ success: true, bookings });
  } catch (err) {
    console.error("Error fetching user bookings:", err);
    res.status(500).json({ success: false, message: "Error fetching bookings" });
  }
});

/* =====================================================
   🟢 GET OWNER BOOKINGS
===================================================== */
router.get("/owner/:ownerId", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate({
        path: "place",
        populate: { path: "owner", select: "username email" },
      })
      .populate("user", "username email");

    const ownerBookings = bookings.filter(
      (b) => b.place?.owner?._id.toString() === req.params.ownerId
    );

    res.json({ success: true, data: ownerBookings });
  } catch (err) {
    console.error("Error fetching owner bookings:", err);
    res.status(500).json({ success: false, message: "Error fetching owner bookings" });
  }
});

/* =====================================================
   🟢 UPDATE BOOKING STATUS (Accept / Reject)
===================================================== */
router.put("/:bookingId/status", async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;

    if (!["Pending", "Confirmed", "Cancelled", "Rejected"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    ).populate("place", "name").populate("user", "username email");

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.json({ success: true, message: "Booking updated successfully", data: booking });
  } catch (err) {
    console.error("Error updating booking:", err);
    res.status(500).json({ success: false, message: "Failed to update booking" });
  }
});

/* =====================================================
   🟢 SUBMIT RATING & REVIEW
===================================================== */
router.post("/:bookingId/review", async (req, res) => {
  try {
    const { rating, review } = req.body;

    const booking = await Booking.findById(req.params.bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    // Only allow reviewing confirmed/completed bookings
    if (!["Confirmed", "Completed"].includes(booking.status)) {
      return res.status(400).json({ success: false, message: "You can only review completed bookings" });
    }

    booking.rating = rating;
    booking.review = review;
    await booking.save();

    res.json({ success: true, message: "Review submitted successfully", booking });
  } catch (err) {
    console.error("Error submitting review:", err);
    res.status(500).json({ success: false, message: "Failed to submit review" });
  }
});

router.post("/:bookingId/review", async (req, res) => {
  try {
    const { rating, review } = req.body;
    const { bookingId } = req.params;

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { rating, review },
      { new: true }
    ).populate("place");

    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });

    // Update average rating for place
    const allReviews = await Booking.find({ place: booking.place._id, rating: { $gt: 0 } });
    const avgRating = allReviews.reduce((a, b) => a + b.rating, 0) / (allReviews.length || 1);

    booking.place.avgRating = avgRating;
    await booking.place.save();

    res.json({ success: true, message: "Review added", booking });
  } catch (err) {
    console.error("Review Error:", err);
    res.status(500).json({ success: false, message: "Failed to add review" });
  }
});


/* =====================================================
   🟢 GET REVIEWS FOR A PLACE
===================================================== */
router.get("/place/:placeId/reviews", async (req, res) => {
  try {
    const reviews = await Booking.find({ place: req.params.placeId, rating: { $exists: true } })
      .populate("user", "username")
      .select("rating review createdAt");

    res.json({ success: true, reviews });
  } catch (err) {
    console.error("Error fetching reviews:", err);
    res.status(500).json({ success: false, message: "Failed to fetch reviews" });
  }
});


export default router;
