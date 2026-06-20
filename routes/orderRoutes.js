const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.post("/", async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
});

router.get("/", async (req, res) => {
  const orders = await Order.find()
    .populate("items.menuItemId");

  res.json(orders);
});

router.get("/:id", async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("items.menuItemId");

  res.json(order);
});

router.put("/:id", async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(order);
});

router.delete("/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);

  res.json({
    message: "Order deleted"
  });
});

module.exports = router;