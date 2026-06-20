const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");
const Table = require("../models/Table");

router.post("/", async (req, res) => {
  const table = await Table.findById(req.body.tableId);

  if (!table.available) {
    return res.status(400).json({
      message: "Table not available"
    });
  }

  const reservation = await Reservation.create(req.body);

  table.available = false;
  await table.save();

  res.status(201).json(reservation);
});

router.get("/", async (req, res) => {
  const reservations = await Reservation.find().populate("tableId");
  res.json(reservations);
});

router.get("/:id", async (req, res) => {
  const reservation = await Reservation.findById(req.params.id);
  res.json(reservation);
});

router.delete("/:id", async (req, res) => {
  const reservation = await Reservation.findById(req.params.id);

  const table = await Table.findById(reservation.tableId);
  table.available = true;
  await table.save();

  await Reservation.findByIdAndDelete(req.params.id);

  res.json({
    message: "Reservation cancelled"
  });
});

module.exports = router;