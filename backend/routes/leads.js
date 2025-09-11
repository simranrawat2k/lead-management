const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");

// Get all leads
router.get("/", async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
});

// Create a lead
router.post("/", async (req, res) => {
  try {
    const { email, phone } = req.body;

    // Check if email or phone already exists
    const existingLead = await Lead.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingLead) {
      return res
        .status(400)
        .json({ message: "Email or phone already registered" });
    }

    const lead = new Lead(req.body);
    await lead.save();
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update a lead
router.put("/:id", async (req, res) => {
  try {
    const { email, phone } = req.body;

    // Check if email or phone is used by someone else
    const existingLead = await Lead.findOne({
      $or: [{ email }, { phone }],
      _id: { $ne: req.params.id },
    });

    if (existingLead) {
      return res
        .status(400)
        .json({ message: "Email or phone already registered" });
    }

    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a lead
router.delete("/:id", async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
