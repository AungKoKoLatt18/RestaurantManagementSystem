const express = require("express");
const router = express.Router();
const MenuItem = require("../models/MenuItem");

// Add menu item
router.post("/", async (req, res) => {
  const item = await MenuItem.create(req.body);
  res.status(201).json(item);
});

// Get all menu items
router.get("/", async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

// Get single item
router.get("/:id", async (req, res) => {
  const item = await MenuItem.findById(req.params.id);
  res.json(item);
});

// Update item
router.put("/:id", async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(item);
});

// Delete item
router.delete("/:id", async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;