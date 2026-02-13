const path = require('path');
const Producto = require('../models/Producto');

// Muestra la página HTML
exports.getFormulario = (req, res) => {
  res.sendFile(path.join(__dirname, '../../vistas/productos.html'));
};

// NUEVA FUNCIÓN: Envía la lista de productos al frontend (Selects)
exports.apiListar = async (req, res) => {
  try {
    const lista = await Producto.listarTodos(); // Llamamos al modelo
    res.json(lista);
  } catch (error) {
    console.error('Error al obtener lista de productos:', error);
    res.status(500).json({ error: 'No se pudieron cargar los productos' });
  }
};

// Guarda un nuevo producto
exports.guardarProducto = async (req, res) => {
  try {
    const nuevoProd = await Producto.crear(req.body);
    res.status(201).json({
      success: true,
      message: 'Producto guardado con éxito',
      id: nuevoProd.insertId,
    });
  } catch (error) {
    console.error('Error al guardar producto:', error);
    res.status(500).json({
      success: false,
      error: error.sqlMessage || 'Error interno en el servidor',
    });
  }
};
