const express = require("express");
const router = express.Router();
const Table = require("../models/Table");

router.post("/", async (req, res) => {
  const table = await Table.create(req.body);
  res.status(201).json(table);
});

router.get("/", async (req, res) => {
  const tables = await Table.find();
  res.json(tables);
});

router.get("/:id", async (req, res) => {
  const table = await Table.findById(req.params.id);
  res.json(table);
});

router.put("/:id", async (req, res) => {
  const table = await Table.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(table);
});

router.delete("/:id", async (req, res) => {
  await Table.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;