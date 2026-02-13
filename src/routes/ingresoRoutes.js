const express = require('express');
const router = express.Router();
const ingresoController = require('../controllers/ingresoController');

router.get('/ingresos', ingresoController.getVista);
router.post('/api/ingresos', ingresoController.apiCrear);

module.exports = router;
