const Inventory = require("../models/inventory");

module.exports = {
    addInventoryItem: async (req, res) => {
        try {
            const newItem = new Inventory(req.body);
            const savedItem = await newItem.save();
            res.status(201).json(savedItem);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    updateInventory: async (req, res) => {
        try {
            const updatedItem = await Inventory.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );
            res.status(200).json(updatedItem);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    getInventory: async (req, res) => {
        try {
            const items = await Inventory.find();
            res.status(200).json(items);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    lowStockItems: async (req, res) => {
        try {
            const items = await Inventory.find({ quantity: { $lt: 5 } });
            res.status(200).json(items);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

}
