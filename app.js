const express = require('express');
const cors = require('cors');
const path = require('path');


const authRoutes = require('./src/routes/authRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');
const productoRoutes = require('./src/routes/productoRoutes');
const categoriaRoutes = require('./src/routes/categoriaRoutes');
const proveedorRoutes = require('./src/routes/proveedorRoutes');
const bodegaRoutes = require('./src/routes/bodegaRoutes');
const ajusteRoutes = require('./src/routes/ajusteRoutes');
const ingresoRoutes = require('./src/routes/ingresoRoutes');
const salidaRoutes = require('./src/routes/salidaRoutes');

const app = express();
const PORT = 3000;


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'vistas'));


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'vistas')));

app.use('/api/auth', authRoutes);
app.use('/', dashboardRoutes);
app.use('/', productoRoutes);
app.use('/', categoriaRoutes);
app.use('/', proveedorRoutes);
app.use('/', bodegaRoutes);
app.use('/', ajusteRoutes);
app.use('/', ingresoRoutes);
app.use('/', salidaRoutes);


const db = require('./db');


app.get('/api/bodegas', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id_bodega, nombre FROM bodegas');
        res.json(rows);
    } catch (e) {
        console.error("Error en API Bodegas:", e);
        res.status(500).json([]);
    }
});


app.use((req, res) => {
    res.status(404).send('Página no encontrada');
});

app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en: http://localhost:${PORT}`);
});
