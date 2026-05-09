const express = require('express');

const router = express.Router();

const postulacionesController =
require('../controllers/postulacionesController');

// GET
router.get(
    '/',
    postulacionesController
    .obtenerPostulaciones
);

// POST
router.post(
    '/',
    postulacionesController
    .crearPostulacion
);

// PUT estado
router.put(
    '/estado',
    postulacionesController
    .actualizarEstado
);

// PUT comentario
router.put(
    '/comentario',
    postulacionesController
    .agregarComentario
);

module.exports = router;