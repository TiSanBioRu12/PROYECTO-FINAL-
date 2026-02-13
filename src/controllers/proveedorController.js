const path = require('path');
const Proveedor = require('../models/Proveedor');

exports.getVista = (req, res) => {
    res.sendFile(path.join(__dirname, '../../vistas/proveedores.html'));
};

// LISTAR TODOS
exports.apiListar = async (req, res) => {
    try {
        const lista = await Proveedor.listarTodos();
        res.json(lista);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener proveedores' });
    }
};

// OBTENER UNO POR ID
exports.apiObtener = async (req, res) => {
    try {
        const { id } = req.params;
        const proveedor = await Proveedor.obtenerPorId(id);

        if (!proveedor) {
            return res.status(404).json({ error: 'Proveedor no encontrado' });
        }

        res.json(proveedor);

    } catch (error) {
        res.status(500).json({ error: 'Error al obtener proveedor' });
    }
};

// CREAR
exports.apiCrear = async (req, res) => {
    try {
        const result = await Proveedor.crear(req.body);
        res.json({ success: true, id: result.insertId });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Error al guardar proveedor' });
    }
};

// ACTUALIZAR
exports.apiActualizar = async (req, res) => {
    try {
        const { id } = req.params;

        await Proveedor.actualizar(id, req.body);

        res.json({ success: true });

    } catch (error) {
        res.status(500).json({ success: false, error: 'Error al actualizar proveedor' });
    }
};

// ELIMINAR
exports.apiEliminar = async (req, res) => {
    try {
        const { id } = req.params;

        await Proveedor.eliminar(id);

        res.json({ success: true });

    } catch (error) {
        res.status(500).json({ success: false, error: 'Error al eliminar proveedor' });
    }
};
