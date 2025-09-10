const express = require("express");
const router = express.Router();
const inventoryController = require("../controllers/inventory");
router.post("/addinventoryItem", inventoryController.addInventoryItem);
router.get("/getInventory", inventoryController.getInventory);
router.put("/updateinventory/:id", inventoryController.updateInventory);
router.get("/low-stock", inventoryController.lowStockItems);

module.exports = router;