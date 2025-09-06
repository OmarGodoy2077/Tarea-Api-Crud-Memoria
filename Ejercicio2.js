const express = require('express');
const app = express();

// Configuración de restricción
const ALLOWED_IP = "127.0.0.1";  // localhost
const ALLOWED_PORT = "3000";     // puerto permitido

// Middleware de restricción por IP/puerto
function ipPortRestrictionMiddleware(req, res, next) {
  const clientIp = req.ip.replace("::ffff:", ""); // Normaliza IPv4 mapeado
  const clientPort = req.socket.remotePort.toString();

  console.log(`Solicitud desde IP: ${clientIp}, Puerto: ${clientPort}`);

  if (clientIp === ALLOWED_IP || clientPort === ALLOWED_PORT) {
    return next(); // Permite la petición
  }

  res.status(403).json({ error: "Acceso prohibido por restricción de IP/puerto" });
}

// Aplica el middleware
app.use(ipPortRestrictionMiddleware);

// Ruta de prueba
app.get('/test', (req, res) => {
  res.json({ message: "Acceso permitido" });
});

// Levanta el servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
