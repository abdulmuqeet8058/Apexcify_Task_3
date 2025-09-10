const express = require('express');
const mongoose = require('mongoose');
const app = express();
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/order');
const tableRoutes = require('./routes/table');
const inventoryRoutes = require('./routes/inventory');
app.use(express.json());
mongoose.connect('mongodb://localhost:27017/task3').then(() => {
    console.log('connected to db');
}).catch((err) => {
    console.log('error connecting to db', err);
});
app.get('/', (req, res) => {
    res.send('Task 3');
});
app.use('/api/menu', menuRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/table', tableRoutes);
app.use('/api/inventory', inventoryRoutes);
app.listen(3000, () => {
    console.log('server is listening on port 3000');
});