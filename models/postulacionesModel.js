const pool = require('../config/db');

// Crear postulación
const crearPostulacion = async (
    nombre,
    correo,
    oferta_id
) => {

    await pool.query(

        `INSERT INTO postulaciones
        (nombre, correo, oferta_id)
        VALUES (?, ?, ?)`,

        [nombre, correo, oferta_id]

    );

};

// Ver postulaciones
const obtenerPostulaciones = async () => {

    const [rows] = await pool.query(
        'SELECT * FROM postulaciones'
    );

    return rows;

};

// Cambiar estado
const actualizarEstado = async (
    id,
    estado
) => {

    await pool.query(

        `UPDATE postulaciones
        SET estado = ?
        WHERE id = ?`,

        [estado, id]

    );

};

// Agregar comentario
const agregarComentario = async (
    id,
    comentario
) => {

    await pool.query(

        `UPDATE postulaciones
        SET comentario = ?
        WHERE id = ?`,

        [comentario, id]

    );

};

module.exports = {
    crearPostulacion,
    obtenerPostulaciones,
    actualizarEstado,
    agregarComentario
};