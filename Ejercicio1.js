const express = require('express');
const app = express();

const VALID_API_KEY = "12345"; // tu clave real

// Middleware de autenticación básica con x-api-key
function apiKeyMiddleware(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    return res.status(401).json({ error: "Falta la cabecera x-api-key" });
  }

  if (apiKey !== VALID_API_KEY) {
    return res.status(403).json({ error: "x-api-key inválida" });
  }

  next(); // pasa al siguiente middleware o ruta
}

app.use(apiKeyMiddleware);

// Ruta de prueba
app.get('/test', (req, res) => {
  res.json({ message: "Acceso concedido" });
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
