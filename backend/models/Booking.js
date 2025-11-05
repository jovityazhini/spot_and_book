import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  place: { type: mongoose.Schema.Types.ObjectId, ref: "Place" },
  date: { type: Date, required: true }, // booking date
  time: { type: String, required: true }, // time slot
  hours: { type: Number, required: true }, // number of hours
  specialRequirements: { type: String, default: "" }, // user message
  paymentId: { type: String ,default:""},

  status: { type: String, default: "Pending" },

  rating: { type: Number, min: 1, max: 5 },
  review: { type: String },
});

export default mongoose.model("Booking", bookingSchema);
