const express = require('express');
const app = express();

app.use(express.json());

// Middleware de normalización de datos
function normalizarTituloMiddleware(req, res, next) {
  if (req.body.titulo && typeof req.body.titulo === 'string') {
    // Quitar espacios al inicio y final y pasar a minúsculas
    req.body.titulo = req.body.titulo.trim().toLowerCase();
  }
  next();
}

// Middleware de validación de título (ya hecho antes)
function validarTituloMiddleware(req, res, next) {
  const { titulo } = req.body;

  if (!titulo || titulo.length < 5) {
    return res.status(400).json({ error: "El titulo debe tener al menos 5 caracteres" });
  }

  next();
}

// Ruta de creación de tarea
app.post('/tareas', normalizarTituloMiddleware, validarTituloMiddleware, (req, res) => {
  const { titulo } = req.body;
  res.json({ message: "Tarea creada exitosamente", titulo });
});

// Ruta de prueba
app.get('/tareas', (req, res) => {
  res.json({ message: "Listado de tareas" });
});

// Servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
