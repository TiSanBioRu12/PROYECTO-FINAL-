const express = require('express');
const router = express.Router();
const bodegaController = require('../controllers/bodegaController');

router.get('/bodegas.html', bodegaController.getVista);

// LISTAR
router.get('/api/bodegas', bodegaController.apiListar);

// OBTENER UNA
router.get('/api/bodegas/:id', bodegaController.apiObtener);

// CREAR
router.post('/api/bodegas', bodegaController.apiCrear);

// ACTUALIZAR
router.put('/api/bodegas/:id', bodegaController.apiActualizar);

// ELIMINAR
router.delete('/api/bodegas/:id', bodegaController.apiEliminar);

module.exports = router;
