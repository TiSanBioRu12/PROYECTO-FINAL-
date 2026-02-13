const path = require('path');
const Bodega = require('../models/Bodega');

exports.getVista = (req, res) => {
  res.sendFile(path.join(__dirname, '../../vistas/bodegas.html'));
};

exports.apiListar = async (req, res) => {
  try {
    const lista = await Bodega.listarTodas();
    res.json(lista);
  } catch (error) {
    console.error('Error en listar bodegas:', error);
    res.status(500).json({ error: 'Error al obtener bodegas' });
  }
};

exports.apiObtener = async (req, res) => {
  try {
    const bodega = await Bodega.obtenerPorId(req.params.id);
    res.json(bodega);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener bodega' });
  }
};

exports.apiCrear = async (req, res) => {
  try {
    const result = await Bodega.crear(req.body);
    res.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error en crear bodega:', error);
    res.status(500).json({ success: false });
  }
};

exports.apiActualizar = async (req, res) => {
  try {
    await Bodega.actualizar(req.params.id, req.body);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};

exports.apiEliminar = async (req, res) => {
  try {
    await Bodega.eliminar(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};
