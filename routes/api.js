const router = require('express').Router();
const { getAutores, createAutor } = require('../controllers/autores.controller');
const { getPosts, createPost, getPostsByAutor } = require('../controllers/posts.controller');

router.get('/autores', getAutores);
router.post('/autores', createAutor);

router.get('/posts', getPosts);
router.post('/posts', createPost);
router.get('/posts/autor/:autorId', getPostsByAutor);

module.exports = router;