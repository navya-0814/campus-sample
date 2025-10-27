import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  status: { type: String, default: "Pending" }, 
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  file: { type: String } // optional file path
}, { timestamps: true });

export default mongoose.model("Ticket", ticketSchema);
