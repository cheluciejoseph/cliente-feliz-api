const express = require('express');
const router = express.Router();
const ofertasController = require('../controllers/ofertasController');

// GET ofertas
router.get('/', ofertasController.listarOfertas);

// POST crear oferta
router.post(
    '/',
    ofertasController.crearOferta
);

// PUT actualizar oferta
router.put(
    '/update',
    ofertasController.actualizarOferta
);

// DELETE eliminar oferta
router.delete(
    '/remove',
    ofertasController.eliminarOferta
);


module.exports = router;