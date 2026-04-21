const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para entender JSON
app.use(express.json());

// Importar rutas
const routesUsuarios = require('./routes/usuarios.routes');
// const routesProductos = require('./routes/productos.routes');

// Uso de las rutas
app.use('/api/usuarios', routesUsuarios);
// app.use('/api/productos', routesProductos);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});