const express = require('express');
const router = express.Router();
const salidaController = require('../controllers/salidaController');

// Esta ruta responderá a POST /salidas/guardar
router.post('/salidas/guardar', salidaController.guardarSalida);

// Si tienes una ruta para ver el HTML, agrégala aquí también
// router.get('/salidas', salidaController.getFormulario);

module.exports = router;
