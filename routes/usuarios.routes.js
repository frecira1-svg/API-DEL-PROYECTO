const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/usuario.controller');

// GET: Obtener todos
router.get('/', UsuarioController.obtenerTodos.bind(UsuarioController));

// GET: Obtener por ID
router.get('/:id', UsuarioController.obtenerPorId.bind(UsuarioController));

// POST: Crear uno nuevo
router.post('/', UsuarioController.crear.bind(UsuarioController));

// PUT: Actualizar
router.put('/:id', UsuarioController.actualizar.bind(UsuarioController));

// DELETE: Eliminar
router.delete('/:id', UsuarioController.eliminar.bind(UsuarioController));

module.exports = router;