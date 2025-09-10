
const mongoose = require("mongoose");

const TableSchema = new mongoose.Schema({
    tableNumber: { type: Number, required: true, unique: true },
    capacity: { type: Number, required: true },
    isAvailable: { type: Boolean, default: true },
    isReserved: { type: Boolean, default: false },
    customerName: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model("Table", TableSchema);
