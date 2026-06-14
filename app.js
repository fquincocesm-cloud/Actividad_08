const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

app.use('/api', require('./routes/api'));

app.use((req, res) => {
    res.status(404).json({ error: 'No se encontró la ruta' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Escuchando en el puerto ${PORT}`);
});