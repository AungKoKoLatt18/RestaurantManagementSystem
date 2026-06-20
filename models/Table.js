const mongoose = require("mongoose");

const tableSchema = new mongoose.Schema({
  tableNumber: Number,
  capacity: Number,
  available: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model("Table", tableSchema);