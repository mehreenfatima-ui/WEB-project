import mongoose from "mongoose";

// A hotel, restaurant, transport option or activity that belongs to one destination
const placeSchema = new mongoose.Schema(
  {
    destination: { type: mongoose.Schema.Types.ObjectId, ref: "Destination", required: true, index: true },
    type: { type: String, enum: ["hotel", "restaurant", "transport", "activity"], required: true },
    name: { type: String, required: true, trim: true },
    location: { type: String, trim: true }, // one-line location details
    price: { type: Number, required: true, min: 0 },
    // hotel = per room / night | restaurant = per person / meal
    // transport = per day (whole group) | activity = per person
    lat: { type: Number },
    lng: { type: Number },
    image: { type: String },
    imageQuery: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Place", placeSchema);
