const express = require("express");
const router = express.Router();
const Inventory = require("../models/Inventory");

router.post("/", async (req, res) => {
  const item = await Inventory.create(req.body);
  res.status(201).json(item);
});

router.get("/", async (req, res) => {
  const items = await Inventory.find();
  res.json(items);
});

router.get("/:id", async (req, res) => {
  const item = await Inventory.findById(req.params.id);
  res.json(item);
});

router.put("/:id", async (req, res) => {
  const item = await Inventory.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(item);
});

router.delete("/:id", async (req, res) => {
  await Inventory.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;