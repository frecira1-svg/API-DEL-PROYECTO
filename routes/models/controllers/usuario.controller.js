const Usuario = require('../models/Usuario');

class UsuarioController {
    // Simulamos una base de datos en un array
    static usuarios = [];

    static obtenerTodos(req, res) {
        res.status(200).json(this.usuarios);
    }

    static crear(req, res) {
        const { id, nombre, email, password } = req.body;
        const nuevoUsuario = new Usuario(id, nombre, email, password);
        UsuarioController.usuarios.push(nuevoUsuario);
        res.status(201).json({ mensaje: "Usuario creado con éxito", data: nuevoUsuario });
    }

    // Aquí irían los métodos para actualizar y eliminar...
}

module.exports = UsuarioController;