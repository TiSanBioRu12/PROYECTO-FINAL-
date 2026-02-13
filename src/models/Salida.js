const db = require('../../db');

const Salida = {
  crear: async datos => {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      // 1. Insertar Cabecera (Tabla salidas)
      const querySalida = `
                INSERT INTO salidas (id_cliente, fecha_salida, tipo_salida, total, observaciones)
                VALUES (?, ?, ?, ?, ?)`;

      const [resSalida] = await connection.query(querySalida, [
        datos.cabecera.id_cliente,
        datos.cabecera.fecha_hora || new Date(),
        datos.cabecera.tipo_salida,
        datos.cabecera.total,
        datos.cabecera.observaciones || '',
      ]);

      const id_salida = resSalida.insertId;

      // 2. Insertar Detalles y RESTAR Stock
      for (const item of datos.detalles) {
        // Insertar en detalle_salida
        await connection.query(
          'INSERT INTO detalle_salida (id_salida, id_producto, id_bodega, cantidad, precio_venta) VALUES (?, ?, ?, ?, ?)',
          [id_salida, item.id_producto, item.id_bodega, item.cantidad, item.precio_venta]
        );

        // RESTAR del stock actual en la tabla productos
        await connection.query(
          'UPDATE productos SET stock_actual = stock_actual - ? WHERE id_producto = ?',
          [item.cantidad, item.id_producto]
        );
      }

      await connection.commit();
      return { success: true };
    } catch (error) {
      await connection.rollback();
      console.error('ERROR EN MODELO SALIDA:', error);
      throw error;
    } finally {
      connection.release();
    }
  },
};

module.exports = Salida;
