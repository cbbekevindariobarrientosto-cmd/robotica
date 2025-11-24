const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const companyRoutes = require('./routes/companyRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const contactRoutes = require('./routes/contactRoutes');
const chatRoutes = require('./routes/chatRoutes'); // ← NUEVO

const app = express();

app.use(cors({ 
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173', 
  credentials: true 
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/company', companyRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/chat', chatRoutes); // ← NUEVO

app.get('/', (req, res) => {
  res.json({
    message: 'API de Logística - Backend corriendo correctamente',
    version: '1.0.0',
    endpoints: { 
      company: '/api/company', 
      services: '/api/services', 
      contact: '/api/contact',
      chat: '/api/chat' // ← NUEVO
    }
  });
});

// Health check para Ollama
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server running',
    ollama: process.env.OLLAMA_URL || 'http://localhost:11434',
    model: process.env.OLLAMA_MODEL || 'gemma2:2b'
  });
});

app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Ruta no encontrada' 
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Error interno del servidor', 
    error: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('🚀 Servidor Backend de Logística iniciado         ');
  console.log('📡 API: http://localhost:' + PORT + '                   ');
  console.log('🤖 Chat IA con Ollama: ' + (process.env.OLLAMA_MODEL || 'gemma2:2b') + '                  ');
});

module.exports = app;