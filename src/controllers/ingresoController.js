const path = require('path');
const Ingreso = require('../models/Ingreso');

exports.getVista = (req, res) => {
  res.sendFile(path.join(__dirname, '../../vistas/ingresos.html'));
};

exports.apiCrear = async (req, res) => {
  try {
    console.log('Datos recibidos del HTML:', req.body);

    // Validamos que lleguen los datos mínimos de la cabecera
    if (!req.body.id_proveedor || !req.body.num_comprobante) {
      return res.status(400).json({
        success: false,
        error: 'Faltan datos de cabecera (Proveedor o Comprobante)',
      });
    }

    const result = await Ingreso.crear(req.body);
    res.json({ success: true });
  } catch (error) {
    console.error('Error en ingresoController:', error);
    res.status(500).json({
      success: false,
      error: error.sqlMessage || 'Error interno en el servidor',
    });
  }
};
