import mongoose from "mongoose";

// One document per "Contact us" message
const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, lowercase: true, trim: true },
    subject: { type: String, trim: true, maxlength: 120, default: "General question" },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: { type: String, enum: ["new", "replied"], default: "new" },
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);
