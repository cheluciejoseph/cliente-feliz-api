const pool = require('../config/db');

// Obtener ofertas
const obtenerOfertas = async () => {

    const [rows] = await pool.query(
        'SELECT * FROM ofertas'
    );

    return rows;
};

// Crear oferta
const crearOferta = async (titulo, descripcion, empresa) => {

    const [result] = await pool.query(
        `INSERT INTO ofertas
        (titulo, descripcion, empresa)
        VALUES (?, ?, ?)`,
        [titulo, descripcion, empresa]
    );

    return result;
};

// Actualizar oferta
const actualizarOferta = async (oferta) => {

    const {
        id,
        titulo,
        descripcion,
        empresa
    } = oferta;

    await pool.query(

        `UPDATE ofertas
        SET titulo = ?,
            descripcion = ?,
            empresa = ?
        WHERE id = ?`,

        [titulo, descripcion, empresa, id]

    );

    return oferta;

};

//Eliminar oferta
const eliminarOferta = async (id) => {
    await pool.query(
        'DELETE FROM ofertas WHERE id = ? ',
        [id]
    );
    return{
        mensaje: ' Oferta eliminada correctamente'
    }
};
module.exports = {
    obtenerOfertas,
    crearOferta,
    actualizarOferta,
    eliminarOferta
};