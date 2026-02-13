const db = require('../../db');

const Producto = {
  // CORRECCIÓN: Ahora incluimos ubicacion_fisica en el SELECT
  listarTodos: async () => {
    const [rows] = await db.query(
      'SELECT id_producto, nombre, sku_interno, stock_actual, ubicacion_fisica FROM productos ORDER BY nombre ASC'
    );
    return rows;
  },

  crear: async datos => {
    const query = `INSERT INTO productos
            (id_categoria, codigo_barra, sku_interno, nombre, descripcion, unidad,
            stock_actual, stock_min, stock_max, punto_reorden, costo_promedio,
            ultimo_costo, ubicacion_fisica, estado)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const params = [
      datos.id_categoria,
      datos.codigo_barra,
      datos.sku_interno,
      datos.nombre,
      datos.descripcion,
      datos.unidad,
      datos.stock_actual,
      datos.stock_min,
      datos.stock_max,
      datos.punto_reorden,
      datos.costo_promedio,
      datos.ultimo_costo,
      datos.ubicacion_fisica,
      datos.estado,
    ];

    const [result] = await db.query(query, params);
    return result;
  },
};

module.exports = Producto;
