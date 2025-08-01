// server.js
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Verificación del webhook de Meta
app.get("/webhook", (req, res) => {
  const VERIFY_TOKEN = "agentify-secret"; // Define tu token personalizado
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === VERIFY_TOKEN) {
    console.log("[Webhook] Verificado correctamente");
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Recepción de mensajes entrantes
app.post("/webhook", (req, res) => {
  const body = req.body;
  console.log("[Webhook] Mensaje recibido:", JSON.stringify(body, null, 2));

  if (body.object) {
    res.sendStatus(200);
  } else {
    res.sendStatus(404);
  }
});

// Inicializar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
