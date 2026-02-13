const db = require('../../db');

const Bodega = {
  listarTodas: async () => {
    const [rows] = await db.query('SELECT * FROM bodegas ORDER BY id_bodega DESC');
    return rows;
  },

  obtenerPorId: async id => {
    const [rows] = await db.query('SELECT * FROM bodegas WHERE id_bodega = ?', [id]);
    return rows[0];
  },

  crear: async datos => {
    const query = `
            INSERT INTO bodegas (nombre, ubicacion, descripcion)
            VALUES (?, ?, ?)
        `;

    const params = [datos.nombre, datos.ubicacion || null, datos.descripcion || null];

    const [result] = await db.query(query, params);
    return result;
  },

  actualizar: async (id, datos) => {
    const query = `
            UPDATE bodegas
            SET nombre = ?,
                ubicacion = ?,
                descripcion = ?
            WHERE id_bodega = ?
        `;

    const params = [datos.nombre, datos.ubicacion || null, datos.descripcion || null, id];

    await db.query(query, params);
  },

  eliminar: async id => {
    await db.query('DELETE FROM bodegas WHERE id_bodega = ?', [id]);
  },
};

module.exports = Bodega;
