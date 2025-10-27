import express from "express";
import multer from "multer";
import Ticket from "../models/Ticket.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// ✅ Create ticket
router.post("/", upload.single("file"), async (req, res) => {
  try {
    console.log("📩 Ticket body received:", req.body);
    const { subject, description, category, user } = req.body;

    if (!subject || !description || !category || !user) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const ticket = await Ticket.create({
      subject,
      description,
      category,
      user,
      file: req.file ? req.file.path : null,
    });

    res.status(201).json({ success: true, ticket });
  } catch (err) {
    console.error("❌ Error creating ticket:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all tickets (Admin)
router.get("/", async (req, res) => {
  try {
    const tickets = await Ticket.find().populate("user", "name email");
    res.json({ success: true, tickets });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get user tickets
router.get("/user/:userId", async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.params.userId });
    res.json({ success: true, tickets });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update ticket status
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ success: true, ticket });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
