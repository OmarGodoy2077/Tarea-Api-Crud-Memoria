const express = require('express');
const app = express();

// Para que Express pueda leer JSON en el body
app.use(express.json());

// Middleware de validación avanzada
function validarTituloMiddleware(req, res, next) {
  const { titulo } = req.body;

  if (!titulo || titulo.length < 5) {
    return res.status(400).json({ error: "El titulo debe tener al menos 5 caracteres" });
  }

  next(); // ✅ Si pasa la validación, sigue al controlador
}

// Ruta de creación de tarea con middleware de validación
app.post('/tareas', validarTituloMiddleware, (req, res) => {
  const { titulo } = req.body;
  res.json({ message: "Tarea creada exitosamente", titulo });
});

// Ruta de prueba GET
app.get('/tareas', (req, res) => {
  res.json({ message: "Listado de tareas" });
});

// Levanta el servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
