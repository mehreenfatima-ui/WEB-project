import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    region: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    tags: [{ type: String, trim: true }],
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    hotelFrom: { type: Number }, // cheapest hotel price per night (sample data)
    image: { type: String },     // optional: your own photo URL, overrides the Unsplash search
    imageQuery: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Destination", destinationSchema);
