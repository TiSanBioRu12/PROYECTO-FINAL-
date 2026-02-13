const path = require('path');
const Categoria = require('../models/Categoria');

// Sirve el archivo HTML desde la carpeta vistas
exports.getVista = (req, res) => {
  res.sendFile(path.join(__dirname, '../../vistas/categorias.html'));
};

// API para listar categorías en formato JSON
exports.apiListar = async (req, res) => {
  try {
    const lista = await Categoria.listarTodas();
    res.json(lista);
  } catch (error) {
    console.error('Error al listar:', error);
    res.status(500).json({ error: 'Error al obtener datos' });
  }
};

// API para crear una nueva categoría
exports.apiCrear = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({ success: false, error: 'El nombre es obligatorio' });
    }

    const result = await Categoria.crear(nombre, descripcion);
    res.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error al crear:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};
