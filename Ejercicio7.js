const express = require('express');
const app = express();

app.use(express.json());

// Middleware para bloquear métodos PATCH y OPTIONS
function bloquearMetodosMiddleware(req, res, next) {
  const metodosProhibidos = ["PATCH", "OPTIONS"];

  if (metodosProhibidos.includes(req.method)) {
    return res.status(405).json({ error: "Método no permitido" });
  }

  next(); // si el método no está prohibido, sigue al siguiente middleware/ruta
}

// Aplica el middleware globalmente
app.use(bloquearMetodosMiddleware);

// Rutas de ejemplo
app.get('/tareas', (req, res) => {
  res.json({ message: "GET OK" });
});

app.post('/tareas', (req, res) => {
  res.json({ message: "POST OK" });
});

app.put('/tareas', (req, res) => {
  res.json({ message: "PUT OK" });
});

// Servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
