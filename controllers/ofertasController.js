const ofertasModel = require('../models/ofertasModel');

// Listar ofertas
const listarOfertas = async (req, res) => {

    try {
        const ofertas = await ofertasModel.obtenerOfertas();
        res.json(ofertas);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error servidor'
        });
    }
};


// Crear oferta
const crearOferta = async (req, res) => {

    try {
        const { id, titulo, descripcion, empresa } = req.body;

        // Validación
        if (!titulo || !descripcion || !empresa) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }
        await ofertasModel.crearOferta(
            titulo,
            descripcion,
            empresa
        );
        res.status(201).json({
            mensaje: 'Oferta creada correctamente'
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            mensaje: 'Error servidor'
        });
    }
};


// Actualizar oferta
const actualizarOferta = async (req, res) => {

    try {

        const ofertaActualizada =
            await ofertasModel.actualizarOferta(
                req.body
            );

        res.status(200).json(
            ofertaActualizada
        );

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al actualizar oferta'
        });
    }

};

// Eliminar oferta
const eliminarOferta = async (req, res) => {

    try {

        const resultado =
            await ofertasModel.eliminarOferta(
                req.body.id
            );

        res.status(200).json(
            resultado
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al eliminar oferta'
        });

    }

};


module.exports = {
    listarOfertas,
    crearOferta,
    actualizarOferta,
    eliminarOferta
};