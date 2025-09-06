const express = require('express');
const app = express();

// Almacén temporal de conteo de peticiones por IP
const requestCounts = {};
const WINDOW_TIME = 60 * 1000; // 1 minuto en milisegundos
const MAX_REQUESTS = 5;

// Middleware de control de carga
function rateLimitMiddleware(req, res, next) {
  const ip = req.ip;

  const now = Date.now();

  if (!requestCounts[ip]) {
    requestCounts[ip] = [];
  }

  // Filtrar solo las peticiones dentro del último minuto
  requestCounts[ip] = requestCounts[ip].filter(timestamp => now - timestamp < WINDOW_TIME);

  if (requestCounts[ip].length >= MAX_REQUESTS) {
    return res.status(429).json({ error: "Demasiadas peticiones, intente más tarde" });
  }

  // Registrar la nueva petición
  requestCounts[ip].push(now);

  next();
}

// Aplica el middleware globalmente (todas las rutas)
app.use(rateLimitMiddleware);

// Rutas de ejemplo
app.get('/test', (req, res) => {
  res.json({ message: "Petición aceptada" });
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
