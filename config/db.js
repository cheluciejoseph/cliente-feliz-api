require('dotenv').config();

const mysql = require('mysql2/promise');

// Verificar variables de entorno requeridas
const requiredEnvs = [
    'DB_HOST',
    'DB_USER',
    'DB_NAME'
];

requiredEnvs.forEach((envVar) => {

    if (!process.env[envVar]) {

        throw new Error(
            'Falta la variable de entorno: ' + envVar
        );

    }

});

// Crear pool de conexiones
const pool = mysql.createPool({

    host: process.env.DB_HOST,

    port: process.env.DB_PORT,

    user: process.env.DB_USER,

    password: process.env.DB_PASSWORD,

    database: process.env.DB_NAME,

    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0

});

module.exports = pool;