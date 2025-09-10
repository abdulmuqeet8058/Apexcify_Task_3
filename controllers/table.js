const Table = require("../models/table");
module.exports = {

    seedTables: async (req, res) => {
        try {
            const defaultTables = [
                { tableNumber: 1, capacity: 2 },
                { tableNumber: 2, capacity: 4 },
                { tableNumber: 3, capacity: 4 },
                { tableNumber: 4, capacity: 6 },
                { tableNumber: 5, capacity: 8 }
            ];


            const existingTables = await Table.find();
            if (existingTables.length > 0) {
                return res.status(400).json({ message: "Tables already exist in DB" });
            }

            await Table.insertMany(defaultTables);
            res.status(201).json({ message: "Default tables seeded successfully", tables: defaultTables });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    reserveTable: async (req, res) => {
        try {
            const { tableNumber, customerName } = req.body;
            const table = await Table.findOne({ tableNumber });

            if (!table) return res.status(404).json({ error: "Table not found" });
            if (table.isReserved) return res.status(400).json({ error: "Table already reserved" });

            table.isReserved = true;
            table.customerName = customerName;
            await table.save();

            res.status(200).json({ message: `Table ${tableNumber} reserved successfully`, table });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    releaseTable: async (req, res) => {
        try {
            const { tableNumber } = req.body;
            const table = await Table.findOne({ tableNumber });

            if (!table) return res.status(404).json({ error: "Table not found" });

            table.isReserved = false;
            table.customerName = null;
            await table.save();

            res.status(200).json({ message: `Table ${tableNumber} released successfully`, table });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },


    getTables: async (req, res) => {
        try {
            const tables = await Table.find();
            res.status(200).json(tables);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

};