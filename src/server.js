const express = require('express');
const corredorRouter = require('./routes/corredorRouter');

const app = express();
const PORT = 8080;

// Middleware para parsear JSON
app.use(express.json());

// Rutas
app.use('/corredores', corredorRouter);

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ errorMsg: "Ruta no encontrada" });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
