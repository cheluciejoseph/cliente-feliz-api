const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

// Carga variables del archivo .env
dotenv.config();

const app = express();

// Middleware para leer JSON
app.use(bodyParser.json());

// Middleware para registrar solicitudes entrantes
app.use((req, res, next) => {
    console.log(`Solicitud entrante: ${req.method} ${req.url}`);
    next(); // continúa hacia la siguiente función
});

// Importar rutas
const routes = require('./routes/ofertasRoutes.js');
const postulacionesRoutes = require('./routes/postulacionesRoutes');

// Asociar rutas
app.use('/api/ofertas', routes);
app.use('/api/postulaciones', postulacionesRoutes);

// Middleware para manejar errores
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Error interno del servidor: Algo salió mal!');
});

// Puerto servidor
const PORT = process.env.PORT || 3001;

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});