
const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menu');

router.post('/create', menuController.addMenuItem);
router.get('/get', menuController.getMenu);
router.put('/update/:id', menuController.updateMenuItem);
router.delete('/delete/:id', menuController.deleteMenuItem);

module.exports = router;
