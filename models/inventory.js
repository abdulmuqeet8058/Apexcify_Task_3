// models/Inventory.js
const mongoose = require("mongoose");

const InventorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true }, // e.g. "Tomato", "Cheese"
    quantity: { type: Number, required: true },           // stock available
    unit: { type: String, required: true }                // e.g. "kg", "pieces"
}, { timestamps: true });

module.exports = mongoose.model("Inventory", InventorySchema);
