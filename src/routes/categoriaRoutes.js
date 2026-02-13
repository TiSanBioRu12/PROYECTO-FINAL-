const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');

// Define las rutas usando las funciones exportadas del controlador
router.get('/categorias', categoriaController.getVista);
router.get('/api/categorias', categoriaController.apiListar);
router.post('/api/categorias', categoriaController.apiCrear);

module.exports = router;
