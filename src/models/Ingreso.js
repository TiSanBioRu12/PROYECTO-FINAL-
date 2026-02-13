const db = require('../../db');

const Ingreso = {
  crear: async datos => {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      // 1. Insertar Cabecera
      const queryIngreso = `
                INSERT INTO ingresos (id_proveedor, fecha_ingreso, tipo_comprobante, num_comprobante, observaciones)
                VALUES (?, ?, ?, ?, ?)`;

      const [resIngreso] = await connection.query(queryIngreso, [
        datos.id_proveedor,
        datos.fecha || new Date(),
        datos.tipo_comprobante,
        datos.num_comprobante,
        datos.observaciones,
      ]);

      const id_ingreso = resIngreso.insertId;

      // 2. Insertar Detalles y Actualizar Stock
      if (datos.detalles && datos.detalles.length > 0) {
        for (const item of datos.detalles) {
          // Guardar cada producto en el detalle
          await connection.query(
            'INSERT INTO detalle_ingreso (id_ingreso, id_producto, id_bodega, cantidad, costo_unitario) VALUES (?, ?, ?, ?, ?)',
            [id_ingreso, item.id_producto, item.id_bodega, item.cantidad, item.costo_unitario]
          );

          // Sumar al stock actual
          await connection.query(
            'UPDATE productos SET stock_actual = stock_actual + ? WHERE id_producto = ?',
            [item.cantidad, item.id_producto]
          );
        }
      }

      await connection.commit();
      return { success: true };
    } catch (error) {
      await connection.rollback();
      console.error('ERROR EN MODELO INGRESO:', error);
      throw error;
    } finally {
      connection.release();
    }
  },
};

module.exports = Ingreso;
