const express = require('express');
const router = express.Router();
const proveedorController = require('../controllers/proveedorController');

router.get('/proveedores.html', proveedorController.getVista);
router.get('/api/proveedores', proveedorController.apiListar);
router.get('/api/proveedores/:id', proveedorController.apiObtener);
router.post('/api/proveedores', proveedorController.apiCrear);
router.put('/api/proveedores/:id', proveedorController.apiActualizar);
router.delete('/api/proveedores/:id', proveedorController.apiEliminar);

module.exports = router;
