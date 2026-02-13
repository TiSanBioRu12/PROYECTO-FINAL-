const mysql = require('mysql2');

// ==========================================
// 🔌 CONFIGURACIÓN DE LA CONEXIÓN (XAMPP)
// ==========================================
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root', // Usuario por defecto en XAMPP
  password: '', // Contraseña vacía por defecto en XAMPP
  database: 'universidad_inventario', // ✅ CORRECTO: Base de datos nueva
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Convertimos a promesas para poder usar async/await en los Modelos
const promisePool = pool.promise();

// ==========================================
// 🧪 TEST DE CONEXIÓN AUTOMÁTICO
// ==========================================
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Error CRÍTICO conectando a la Base de Datos:', err.code);
    console.error('⚠️ Detalles del error:', err.message);

    if (err.code === 'ER_BAD_DB_ERROR') {
      console.error(
        '👉 SUGERENCIA: Verifica que la base de datos "universidad_inventario" exista en phpMyAdmin.'
      );
    }
    if (err.code === 'ECONNREFUSED') {
      console.error('👉 SUGERENCIA: Verifica que MySQL esté en VERDE (Start) en XAMPP.');
    }
  } else {
    console.log('✅ Conexión a Base de Datos "universidad_inventario" EXITOSA');
    connection.release(); // Importante: liberar la conexión
  }
});

module.exports = promisePool;
