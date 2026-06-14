const AutoresModel = require('../models/autores.model');

const getAutores = async (req, res) => {
    try {
        const autores = await AutoresModel.getAll();
        res.json(autores);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createAutor = async (req, res) => {
    try {
        const nuevoId = await AutoresModel.create(req.body);
        const autorCreado = await AutoresModel.getById(nuevoId);
        res.status(201).json(autorCreado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getAutores, createAutor };