import mongoose from "mongoose";

// A ready-made trip (for example 3 days or 5 days) for one destination.
// The traveller then picks one of 3 hotels, restaurants and transport options, plus activities.
const packageSchema = new mongoose.Schema(
  {
    destination: { type: mongoose.Schema.Types.ObjectId, ref: "Destination", required: true, index: true },
    title: { type: String, required: true, trim: true },
    days: { type: Number, required: true, min: 1 },
    description: { type: String, required: true },
    itinerary: [{ type: String }], // one short line per day
    mealsPerDay: { type: Number, default: 2 }, // lunch + dinner (breakfast is at the hotel)
  },
  { timestamps: true }
);

export default mongoose.model("Package", packageSchema);
