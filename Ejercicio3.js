const express = require('express');
const app = express();

// Middleware de logging detallado
function loggingMiddleware(req, res, next) {
  const now = new Date();
  
  // Formatear fecha/hora: YYYY-MM-DD HH:mm:ss
  const formattedDate = now.toISOString().replace('T', ' ').split('.')[0];

  console.log(`${req.method} ${req.originalUrl} - ${formattedDate}`);

  next(); // continúa al siguiente middleware/ruta
}

app.use(loggingMiddleware);

// Rutas de ejemplo
app.get('/tareas', (req, res) => {
  res.json({ message: "Listado de tareas" });
});

app.post('/tareas', (req, res) => {
  res.json({ message: "Nueva tarea creada" });
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
