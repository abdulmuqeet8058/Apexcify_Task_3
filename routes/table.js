const express = require("express");
const router = express.Router();
const tableController = require("../controllers/table");
router.post("/seed", tableController.seedTables);
router.post("/reserve", tableController.reserveTable);
router.post("/release", tableController.releaseTable);
router.get("/getTables", tableController.getTables);
module.exports = router;