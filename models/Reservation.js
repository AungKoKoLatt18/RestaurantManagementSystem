const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
  customerName: String,
  tableId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Table"
  },
  reservationTime: Date
});

module.exports = mongoose.model("Reservation", reservationSchema);