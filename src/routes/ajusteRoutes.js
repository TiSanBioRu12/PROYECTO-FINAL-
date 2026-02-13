const express = require('express');
const router = express.Router();
const ajusteController = require('../controllers/ajusteController');

router.get('/ajustes', ajusteController.getVista); // Cambié ajustes.html a /ajustes para que sea más limpio
router.get('/api/ajustes', ajusteController.apiListar);
router.post('/api/ajustes', ajusteController.apiCrear);

module.exports = router;
