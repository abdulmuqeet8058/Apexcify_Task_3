
const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
    table: { type: mongoose.Schema.Types.ObjectId, ref: "Table", required: true },
    items: [
        {
            menuItem: { type: String, required: true },
            quantity: { type: Number, required: true }
        }
    ],
    totalPrice: { type: Number, required: true },
    status: {
        type: String,
        enum: ["pending", "completed"],
        default: "pending"
    }
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);
