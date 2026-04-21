const Usuario = require('../routes/models/Usuario');

class UsuarioController {
    // Base de datos simulada
    static usuarios = [
        { id: 1, nombre: "Freddy", email: "freddy@example.com", password: "12345" }
    ];

    static obtenerTodos(req, res) {
        try {
            res.status(200).json(this.usuarios);
        } catch (error) {
            res.status(500).json({ error: "Error al obtener usuarios" });
        }
    }

    static obtenerPorId(req, res) {
        try {
            const { id } = req.params;
            const usuario = this.usuarios.find(u => u.id === parseInt(id));
            
            if (!usuario) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }
            
            res.status(200).json(usuario);
        } catch (error) {
            res.status(500).json({ error: "Error al obtener usuario" });
        }
    }

    static crear(req, res) {
        try {
            const { id, nombre, email, password } = req.body;
            
            // Validar campos obligatorios
            if (!id || !nombre || !email || !password) {
                return res.status(400).json({ error: "Faltan campos requeridos" });
            }

            // Verificar si el ID ya existe
            if (this.usuarios.some(u => u.id === id)) {
                return res.status(409).json({ error: "El usuario ya existe" });
            }

            const nuevoUsuario = new Usuario(id, nombre, email, password);
            UsuarioController.usuarios.push(nuevoUsuario);
            
            res.status(201).json({ 
                mensaje: "Usuario creado con éxito", 
                data: nuevoUsuario 
            });
        } catch (error) {
            res.status(500).json({ error: "Error al crear usuario" });
        }
    }

    static actualizar(req, res) {
        try {
            const { id } = req.params;
            const { nombre, email, password } = req.body;
            
            const usuario = this.usuarios.find(u => u.id === parseInt(id));
            
            if (!usuario) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }

            // Actualizar solo los campos proporcionados
            if (nombre) usuario.nombre = nombre;
            if (email) usuario.email = email;
            if (password) usuario.password = password;
            
            res.status(200).json({ 
                mensaje: "Usuario actualizado con éxito", 
                data: usuario 
            });
        } catch (error) {
            res.status(500).json({ error: "Error al actualizar usuario" });
        }
    }

    static eliminar(req, res) {
        try {
            const { id } = req.params;
            const index = this.usuarios.findIndex(u => u.id === parseInt(id));
            
            if (index === -1) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }

            const usuarioEliminado = this.usuarios.splice(index, 1);
            res.status(200).json({ 
                mensaje: "Usuario eliminado con éxito", 
                data: usuarioEliminado[0] 
            });
        } catch (error) {
            res.status(500).json({ error: "Error al eliminar usuario" });
        }
    }
}

module.exports = UsuarioController;
