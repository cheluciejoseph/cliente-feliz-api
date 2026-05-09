const postulacionesModel =
require('../models/postulacionesModel');

// Crear postulación
const crearPostulacion = async (
    req,
    res
) => {

    try {

        const {
            nombre,
            correo,
            oferta_id
        } = req.body;

        await postulacionesModel.crearPostulacion(
            nombre,
            correo,
            oferta_id
        );

        res.status(201).json({
            mensaje:
            'Postulación creada correctamente'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            mensaje: 'Error servidor'
        });

    }

};

// Ver postulaciones
const obtenerPostulaciones = async (
    req,
    res
) => {

    try {

        const postulaciones =
            await postulacionesModel
            .obtenerPostulaciones();

        res.json(postulaciones);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            mensaje: 'Error servidor'
        });

    }

};

// Actualizar estado
const actualizarEstado = async (
    req,
    res
) => {

    try {

        const { id, estado } =
        req.body;

        await postulacionesModel
        .actualizarEstado(
            id,
            estado
        );

        res.json({
            mensaje:
            'Estado actualizado'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            mensaje: 'Error servidor'
        });

    }

};

// Agregar comentario
const agregarComentario = async (
    req,
    res
) => {

    try {

        const {
            id,
            comentario
        } = req.body;

        await postulacionesModel
        .agregarComentario(
            id,
            comentario
        );

        res.json({
            mensaje:
            'Comentario agregado'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            mensaje: 'Error servidor'
        });

    }

};

module.exports = {
    crearPostulacion,
    obtenerPostulaciones,
    actualizarEstado,
    agregarComentario
};