const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

const registroRoutes = require('./routes/RegistroRoutes');

app.use('/registros', registroRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});