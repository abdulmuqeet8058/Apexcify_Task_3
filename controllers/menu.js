const Menu = require("../models/menu");

module.exports = {
    addMenuItem: async (req, res) => {
        try {
            const newItem = new Menu(req.body);
            const savedItem = await newItem.save();
            res.status(201).json(savedItem);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    getMenu: async (req, res) => {
        try {
            const items = await Menu.find();
            res.status(200).json(items);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    updateMenuItem: async (req, res) => {
        try {
            const updated = await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.status(200).json(updated);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    deleteMenuItem: async (req, res) => {
        try {
            await Menu.findByIdAndDelete(req.params.id);
            res.status(200).json({ message: "Menu item deleted" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
}


