const path = require('path');
const Salida = require('../models/Salida');

exports.guardarSalida = async (req, res) => {
  try {
    const { cabecera, detalles } = req.body;

    // Adaptamos los datos para el modelo que me pasaste antes
    const datosParaModelo = {
      cabecera: {
        id_cliente: cabecera.cliente_nombre, // Nombre escrito en el input
        fecha_hora: cabecera.fecha_hora,
        tipo_salida: cabecera.tipo_salida,
        total: cabecera.total,
        observaciones: 'Salida de inventario',
      },
      detalles: detalles,
    };

    const resultado = await Salida.crear(datosParaModelo);
    res.json({ success: true, message: 'Guardado correctamente' });
  } catch (error) {
    console.error('Error en controlador:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
