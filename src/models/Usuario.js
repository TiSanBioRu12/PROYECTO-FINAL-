const db = require('../../db');

const Usuario = {
  verificarCredenciales: async (username, password) => {
    try {
      // Notar que la tabla es 'usuarios' (con 's' al final)
      console.log(`🔍 [MODELO] Consultando en tabla 'usuarios'...`);
      const query = 'SELECT * FROM usuarios WHERE username = ? AND password = ?';

      const [rows] = await db.query(query, [username, password]);

      console.log(`📊 [MODELO] Resultados encontrados en DB: ${rows.length}`);

      if (rows.length > 0) {
        // Encontramos coincidencia
        return rows[0];
      } else {
        return null;
      }
    } catch (error) {
      console.error('🔥 Error en el modelo Usuario:', error);
      throw error;
    }
  },
};

module.exports = Usuario;
