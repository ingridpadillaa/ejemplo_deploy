const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '¡Servidor funcionando!' });
});

app.get('/api/data', (req, res) => {
  res.json({ 
    message: 'Datos desde el backend',
    timestamp: new Date().toISOString()
  });
});

app.post('/api/submit', (req, res) => {
  const { name } = req.body;
  res.json({ 
    success: true, 
    message: `Hola ${name}, tu datos se guardaron!` 
  });
});

// Ruta para servir el frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});