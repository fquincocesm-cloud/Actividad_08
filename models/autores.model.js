const db = require('../config/db');

const getAll = async () => {
    const [result] = await db.query('SELECT * FROM autores');
    return result;
};

const getById = async (id) => {
    const [result] = await db.query('SELECT * FROM autores WHERE id = ?', [id]);
    return result[0];
};

const create = async ({ nombre, email, imagen }) => {
    const [result] = await db.query(
        'INSERT INTO autores (nombre, email, imagen) VALUES (?, ?, ?)',
        [nombre, email, imagen]
    );
    return result.insertId;
};

module.exports = { getAll, getById, create };