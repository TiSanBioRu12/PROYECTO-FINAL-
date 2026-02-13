const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

// Mostrar la vista
router.get('/productos.html', productoController.getFormulario);
router.get('/api/productos', productoController.apiListar);

// API para guardar
router.post('/api/productos', productoController.guardarProducto);

module.exports = router;
