const Order = require("../models/order");
const Menu = require("../models/menu");
const Inventory = require("../models/inventory");
const Table = require('../models/table');
module.exports = {
    placeOrder: async (req, res) => {
        try {
            const { tableId, items } = req.body;


            const table = await Table.findById(tableId);
            if (!table) return res.status(404).json({ error: "Table not found" });

            let totalPrice = 0;


            for (const item of items) {
                const inventoryItem = await Inventory.findOne({ name: item.menuItem });
                if (!inventoryItem) {
                    return res.status(404).json({ error: `Item ${item.menuItem} not found in inventory` });
                }
                if (inventoryItem.quantity < item.quantity) {
                    return res.status(400).json({ error: `Not enough stock for ${item.menuItem}` });
                }


                inventoryItem.quantity -= item.quantity;
                await inventoryItem.save();


                totalPrice += item.quantity * 10;
            }


            const newOrder = new Order({
                table: tableId,
                items,
                totalPrice,
                status: "pending"
            });
            const savedOrder = await newOrder.save();

            res.status(201).json({ message: "Order placed successfully", order: savedOrder });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },


    getOrders: async (req, res) => {
        try {
            const orders = await Order.find().populate("table");
            res.status(200).json(orders);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },


    updateOrder: async (req, res) => {
        try {
            const updatedOrder = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.status(200).json(updatedOrder);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
}

