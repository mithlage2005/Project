const express = require('express');
const productController = require('../controllers/productController');

const productRoutes = express.Router();

productRoutes.post('/create',productController.createProduct)
productRoutes.get('/all',productController.viewAll)
productRoutes.get('/view/:id',productController.view)
productRoutes.put('/update/:id',productController.updateProduct)
productRoutes.delete('/delete/:id',productController.deleteProduct)

module.exports = productRoutes
