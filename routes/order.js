
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order');

router.post('/create', orderController.placeOrder);
router.get('/get', orderController.getOrders);
router.put('/update/:id', orderController.updateOrder);


module.exports = router;   
