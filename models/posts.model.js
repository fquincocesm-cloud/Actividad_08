const db = require('../config/db');

const getAllPostsWithAutor = async () => {
    const query = `
        SELECT p.*, a.nombre AS autor_nombre, a.email AS autor_email, a.imagen AS autor_imagen
        FROM posts p
        INNER JOIN autores a ON p.autor_id = a.id
    `;

    const [result] = await db.query(query);
    
    return result.map(row => ({
        id: row.id,
        titulo: row.titulo,
        descripcion: row.descripcion,
        fecha_creacion: row.fecha_creacion,
        categoria: row.categoria,
        autor: {
            id: row.autor_id,
            nombre: row.autor_nombre,
            email: row.autor_email,
            imagen: row.autor_imagen
        }
    })
    );
};

const getByAutorId = async (autorId) => {
    const query = 'SELECT * FROM posts WHERE autor_id = ?';
    const [result] = await db.query(query, [autorId]);
    return result;
};

const createPost = async ({ titulo, descripcion, categoria, autor_id }) => {
    const [result] = await db.query(
        'INSERT INTO posts (titulo, descripcion, categoria, autor_id) VALUES (?, ?, ?, ?)',
        [titulo, descripcion, categoria, autor_id]
    );
    return result.insertId;
};

module.exports = { getAllPostsWithAutor, getByAutorId, createPost };