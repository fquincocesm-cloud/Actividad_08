const PostsModel = require('../models/posts.model');
const AutoresModel = require('../models/autores.model');

const getPosts = async (req, res) => {
    try {
        const posts = await PostsModel.getAllPostsWithAutor();
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createPost = async (req, res) => {
    try {
        const nuevoId = await PostsModel.create(req.body);
        res.status(201).json({ message: 'Post creado.', id: nuevoId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getPostsByAutor = async (req, res) => {
    try {
        const { autorId } = req.params;
        
        const autor = await AutoresModel.getById(autorId);
        if (!autor) {
            return res.status(404).json({ error: 'No se encuentra el autor.' });
        }

        const posts = await PostsModel.getByAutorId(autorId);
        res.json({ autor, posts });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getPosts, createPost, getPostsByAutor };
