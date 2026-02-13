const path = require('path');
const Ajuste = require('../models/Ajuste');

exports.getVista = (req, res) => {
  res.sendFile(path.join(__dirname, '../../vistas/ajustes.html'));
};

exports.apiListar = async (req, res) => {
  try {
    const lista = await Ajuste.listarTodos(); // Usamos la función corregida
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener historial' });
  }
};

exports.apiCrear = async (req, res) => {
  try {
    // Validamos que los datos no lleguen vacíos
    if (!req.body.id_producto || !req.body.cantidad) {
      return res.status(400).json({ success: false, error: 'Faltan datos obligatorios' });
    }

    const result = await Ajuste.crear(req.body);
    res.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error detallado:', error);
    res.status(500).json({
      success: false,
      error: error.sqlMessage || 'Error al registrar ajuste',
    });
  }
};
