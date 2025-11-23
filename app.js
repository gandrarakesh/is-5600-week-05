const express = require('express');
const api = require('./api');
const middleware = require('./middleware');
const orders = require('./orders'); // Make sure this file exists
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public'))); // public folder for frontend files
app.use(express.json()); // replaces body-parser
app.use(middleware.cors);

// ----------------------
// PRODUCT ROUTES
// ----------------------
app.get('/', api.handleRoot);

app.get('/products', api.listProducts);
app.get('/products/:id', api.getProduct);
app.post('/products', api.createProduct);
app.put('/products/:id', api.editProduct);
app.delete('/products/:id', api.deleteProduct);

// ----------------------
// ORDER ROUTES
// ----------------------
app.get('/orders', api.listOrders);
app.post('/orders', api.createOrder);

app.put('/orders/:id', async (req, res, next) => {
  try {
    const updatedOrder = await orders.edit(req.params.id, req.body);
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
});

app.delete('/orders/:id', async (req, res, next) => {
  try {
    await orders.destroy(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

// ----------------------
// SERVER START
// ----------------------
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

