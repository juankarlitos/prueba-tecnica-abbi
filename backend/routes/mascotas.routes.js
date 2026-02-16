const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/mascotas.json');

// Función para leer las mascotas del archivo JSON
const leerMascotas = () => {
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
};

// Función para guardar las mascotas en el archivo JSON
const guardarMascotas = (mascotas) => {
    fs.writeFileSync(dataPath, JSON.stringify(mascotas, null, 4), 'utf-8');
};

// Función para generar el siguiente ID disponible
const generarId = (mascotas) => {
    if (mascotas.length === 0) return 1;
    const maxId = Math.max(...mascotas.map(m => m.id));
    return maxId + 1;
};

// Función de validación
const validarMascota = (mascota) => {
    const errores = [];

    if (!mascota.nombre || mascota.nombre.trim() === '') {
        errores.push('El nombre es obligatorio.');
    }
    if (!mascota.tipo || mascota.tipo.trim() === '') {
        errores.push('El tipo es obligatorio.');
    }
    if (!mascota.raza || mascota.raza.trim() === '') {
        errores.push('La raza es obligatoria.');
    }
    if (mascota.edad === undefined || mascota.edad === null || mascota.edad < 0) {
        errores.push('La edad debe ser un número mayor o igual a 0.');
    }
    if (mascota.peso === undefined || mascota.peso === null || mascota.peso <= 0) {
        errores.push('El peso debe ser un número mayor a 0.');
    }
    if (!mascota.dueno || mascota.dueno.trim() === '') {
        errores.push('El dueño es obligatorio.');
    }

    return errores;
};

// ============================================================
// GET /api/mascotas - Listar mascotas con filtros opcionales
// Filtros: tipo, raza, nombre
// ============================================================
router.get('/', (req, res) => {
    try {
        let mascotas = leerMascotas();
        const { tipo, raza, nombre } = req.query;

        if (tipo) {
            mascotas = mascotas.filter(m =>
                m.tipo.toLowerCase().includes(tipo.toLowerCase())
            );
        }
        if (raza) {
            mascotas = mascotas.filter(m =>
                m.raza.toLowerCase().includes(raza.toLowerCase())
            );
        }
        if (nombre) {
            mascotas = mascotas.filter(m =>
                m.nombre.toLowerCase().includes(nombre.toLowerCase())
            );
        }

        res.json({
            mensaje: 'Mascotas obtenidas correctamente',
            total: mascotas.length,
            data: mascotas
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las mascotas', error: error.message });
    }
});

// ============================================================
// GET /api/mascotas/:id - Obtener mascota por ID
// ============================================================
router.get('/:id', (req, res) => {
    try {
        const mascotas = leerMascotas();
        const id = parseInt(req.params.id);
        const mascota = mascotas.find(m => m.id === id);

        if (!mascota) {
            return res.status(404).json({ mensaje: `Mascota con ID ${id} no encontrada.` });
        }

        res.json({
            mensaje: 'Mascota encontrada',
            data: mascota
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener la mascota', error: error.message });
    }
});

// ============================================================
// POST /api/mascotas - Ingresar nueva mascota
// ============================================================
router.post('/', (req, res) => {
    try {
        const errores = validarMascota(req.body);
        if (errores.length > 0) {
            return res.status(400).json({ mensaje: 'Errores de validación', errores });
        }

        const mascotas = leerMascotas();
        const nuevaMascota = {
            id: generarId(mascotas),
            nombre: req.body.nombre.trim(),
            tipo: req.body.tipo.trim(),
            raza: req.body.raza.trim(),
            edad: Number(req.body.edad),
            peso: Number(req.body.peso),
            dueno: req.body.dueno.trim()
        };

        mascotas.push(nuevaMascota);
        guardarMascotas(mascotas);

        res.status(201).json({
            mensaje: 'Mascota creada correctamente',
            data: nuevaMascota
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la mascota', error: error.message });
    }
});

// ============================================================
// PUT /api/mascotas/:id - Actualizar datos de mascota
// ============================================================
router.put('/:id', (req, res) => {
    try {
        const errores = validarMascota(req.body);
        if (errores.length > 0) {
            return res.status(400).json({ mensaje: 'Errores de validación', errores });
        }

        const mascotas = leerMascotas();
        const id = parseInt(req.params.id);
        const index = mascotas.findIndex(m => m.id === id);

        if (index === -1) {
            return res.status(404).json({ mensaje: `Mascota con ID ${id} no encontrada.` });
        }

        mascotas[index] = {
            id: id,
            nombre: req.body.nombre.trim(),
            tipo: req.body.tipo.trim(),
            raza: req.body.raza.trim(),
            edad: Number(req.body.edad),
            peso: Number(req.body.peso),
            dueno: req.body.dueno.trim()
        };

        guardarMascotas(mascotas);

        res.json({
            mensaje: 'Mascota actualizada correctamente',
            data: mascotas[index]
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la mascota', error: error.message });
    }
});

// ============================================================
// DELETE /api/mascotas/:id - Eliminar mascota
// ============================================================
router.delete('/:id', (req, res) => {
    try {
        const mascotas = leerMascotas();
        const id = parseInt(req.params.id);
        const index = mascotas.findIndex(m => m.id === id);

        if (index === -1) {
            return res.status(404).json({ mensaje: `Mascota con ID ${id} no encontrada.` });
        }

        const mascotaEliminada = mascotas.splice(index, 1)[0];
        guardarMascotas(mascotas);

        res.json({
            mensaje: 'Mascota eliminada correctamente',
            data: mascotaEliminada
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la mascota', error: error.message });
    }
});

module.exports = router;
