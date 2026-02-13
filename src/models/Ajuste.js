const db = require('../../db');

const Ajuste = {
    crear: async (datos) => {
        const connection = await db.getConnection();
        try {
            await connection.beginTransaction();

            // 1. Insertar el ajuste con TODOS los campos que pide tu DB
            const queryAjuste = `
                INSERT INTO ajustes (id_producto, id_bodega, tipo_ajuste, cantidad, motivo, fecha_ajuste, usuario_responsable)
                VALUES (?, ?, ?, ?, ?, ?, ?)`;

            const [resAjuste] = await connection.query(queryAjuste, [
                datos.id_producto,
                datos.id_bodega,
                datos.tipo_ajuste,
                datos.cantidad,
                datos.motivo,
                datos.fecha_ajuste || new Date(),
                datos.usuario_responsable
            ]);

            // 2. Actualizar stock en la tabla productos
            const operador = datos.tipo_ajuste === 'Entrada' ? '+' : '-';
            await connection.query(
                `UPDATE productos SET stock_actual = stock_actual ${operador} ? WHERE id_producto = ?`,
                [datos.cantidad, datos.id_producto]
            );

            await connection.commit();
            return resAjuste;
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    listarTodos: async () => {
        const [rows] = await db.query(`
            SELECT a.*, p.nombre as nombre_producto
            FROM ajustes a
            INNER JOIN productos p ON a.id_producto = p.id_producto
            ORDER BY a.fecha_ajuste DESC
        `);
        return rows;
    }
};

module.exports = Ajuste;
