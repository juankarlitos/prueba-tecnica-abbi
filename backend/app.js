const express = require('express');
const cors = require('cors');
const mascotasRoutes = require('./routes/mascotas.routes');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/mascotas', mascotasRoutes);

// Ruta base
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API Veterinaria - Sistema de Gestión de Mascotas',
        endpoints: {
            listar: 'GET /api/mascotas',
            listarConFiltros: 'GET /api/mascotas?tipo=Perro&raza=Labrador',
            obtenerPorId: 'GET /api/mascotas/:id',
            crear: 'POST /api/mascotas',
            actualizar: 'PUT /api/mascotas/:id',
            eliminar: 'DELETE /api/mascotas/:id'
        }
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`API disponible en http://localhost:${PORT}/api/mascotas`);
});