const db = require('../../db');

const Categoria = {
  // Obtiene todas las categorías de la tabla 'categorias'
  listarTodas: async () => {
    const [rows] = await db.query('SELECT * FROM categorias ORDER BY id_categoria DESC');
    return rows;
  },

  // Inserta solo nombre y descripción (id_categoria es AUTO_INCREMENT)
  crear: async (nombre, descripcion) => {
    const query = 'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)';
    const [result] = await db.query(query, [nombre, descripcion]);
    return result;
  },
};

module.exports = Categoria;
