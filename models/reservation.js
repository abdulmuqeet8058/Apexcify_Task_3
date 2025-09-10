// models/Reservation.js
const mongoose = require("mongoose");

const ReservationSchema = new mongoose.Schema({
    table: { type: mongoose.Schema.Types.ObjectId, ref: "Table", required: true },
    customerName: { type: String, required: true },
    customerPhone: { type: String },
    date: { type: Date, required: true },
    numberOfPeople: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Reservation", ReservationSchema);
