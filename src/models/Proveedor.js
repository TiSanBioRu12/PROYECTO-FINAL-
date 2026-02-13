const db = require('../../db');

const Proveedor = {
  listarTodos: async () => {
    const [rows] = await db.query('SELECT * FROM proveedores ORDER BY id_proveedor DESC');
    return rows;
  },

  obtenerPorId: async id => {
    const [rows] = await db.query('SELECT * FROM proveedores WHERE id_proveedor = ?', [id]);
    return rows[0];
  },

  crear: async datos => {
    const query = `INSERT INTO proveedores
            (nombre_empresa, ruc, telefono, email, direccion, estado)
            VALUES (?, ?, ?, ?, ?, ?)`;

    const params = [
      datos.nombre,
      datos.ruc || null,
      datos.telefono || null,
      datos.email || null,
      datos.direccion || null,
      datos.estado || 'activo',
    ];

    const [result] = await db.query(query, params);
    return result;
  },

  actualizar: async (id, datos) => {
    const query = `
            UPDATE proveedores
            SET nombre_empresa = ?,
                ruc = ?,
                telefono = ?,
                email = ?,
                direccion = ?,
                estado = ?
            WHERE id_proveedor = ?
        `;

    const params = [
      datos.nombre,
      datos.ruc || null,
      datos.telefono || null,
      datos.email || null,
      datos.direccion || null,
      datos.estado || 'activo',
      id,
    ];

    await db.query(query, params);
  },

  eliminar: async id => {
    await db.query('DELETE FROM proveedores WHERE id_proveedor = ?', [id]);
  },
};

module.exports = Proveedor;
