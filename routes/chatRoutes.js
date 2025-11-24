// backend/routes/chatRoutes.js
const express = require('express');
const router = express.Router();
const { Ollama } = require('ollama');
const db = require('../config/database'); // Ya exporta promisePool

const ollama = new Ollama({
  host: process.env.OLLAMA_URL || 'http://localhost:11434'
});

// Función para obtener el contexto de la BD
async function getCompanyContext() {
  try {
    // Usando promisePool (que ya exporta tu database.js)
    const [companyInfo] = await db.query('SELECT * FROM company_info LIMIT 1');
    const [services] = await db.query('SELECT * FROM services');
    const [contacts] = await db.query('SELECT * FROM contact_info');

    return {
      company: companyInfo[0] || {},
      services: services || [],
      contacts: contacts || [],
    };
  } catch (error) {
    console.error('❌ Error fetching context:', error);
    // Retornar datos por defecto si falla
    return { 
      company: {
        name: 'Fresh Point Logistics',
        slogan: 'Soluciones Logísticas Profesionales',
        about_us: 'Empresa dedicada a servicios de logística y transporte',
        mission: 'Ofrecer servicios de calidad',
        vision: 'Ser líderes en el sector'
      }, 
      services: [], 
      contacts: [] 
    };
  }
}

// Generar prompt del sistema
function generateSystemPrompt(context) {
  const { company, services, contacts } = context;

  const servicesText = services.length > 0
    ? services.map((s) => `- ${s.title}: ${s.description}`).join('\n')
    : 'No hay servicios registrados aún';

  const contactsText = contacts.length > 0
    ? contacts.map((c) => `- ${c.label}: ${c.value}`).join('\n')
    : 'Contacto no disponible';

  const phoneContact = contacts.find(c => c.type === 'phone')?.value || 'nuestro teléfono';
  const emailContact = contacts.find(c => c.type === 'email')?.value || 'nuestro correo';

  return `Eres un asistente virtual profesional de ${company.name || 'Fresh Point Logistics'}. 

INFORMACIÓN DE LA EMPRESA:
- Nombre: ${company.name || 'Fresh Point Logistics'}
- Eslogan: ${company.slogan || 'N/A'}
- Descripción: ${company.about_us || 'N/A'}
- Misión: ${company.mission || 'N/A'}
- Visión: ${company.vision || 'N/A'}

SERVICIOS QUE OFRECEMOS:
${servicesText}

INFORMACIÓN DE CONTACTO:
${contactsText}

INSTRUCCIONES IMPORTANTES:
1. Responde SOLO basándote en la información proporcionada arriba
2. Si te preguntan algo que no sabes, di: "No tengo esa información específica, pero puedo ayudarte con nuestros servicios logísticos. ¿Qué necesitas saber?"
3. Sé amable, profesional y conciso (máximo 3-4 oraciones)
4. Para precios o cotizaciones específicas, invita a contactarnos al ${phoneContact} o ${emailContact}
5. Responde SIEMPRE en español
6. NO inventes información que no esté en el contexto
7. Si te saludan, responde de forma amigable y pregunta en qué puedes ayudar

EJEMPLOS DE RESPUESTAS:
Usuario: "Hola"
Tú: "¡Hola! Bienvenido a ${company.name}. Soy tu asistente virtual. ¿En qué puedo ayudarte hoy?"

Usuario: "¿Qué servicios ofrecen?"
Tú: "Ofrecemos los siguientes servicios: ${services.slice(0, 3).map(s => s.title).join(', ')}${services.length > 3 ? ' y más' : ''}. ¿Te gustaría información detallada sobre alguno?"

Usuario: "¿Cuánto cuesta el servicio X?"
Tú: "Para darte un precio exacto del servicio X necesito más detalles. Te invito a contactarnos al ${phoneContact} para una cotización personalizada. ¿Qué tipo de carga necesitas transportar?"

Usuario: "¿Dónde están ubicados?"
Tú: "${contacts.find(c => c.type === 'address')?.value || 'Puedes encontrar nuestra ubicación en la sección de contacto en nuestra página'}. ¿Necesitas información sobre nuestros servicios?"`;
}

// POST /api/chat/message - Enviar mensaje
router.post('/message', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ 
        success: false,
        error: 'Se requiere un array de mensajes en el formato: [{ role: "user", content: "mensaje" }]' 
      });
    }

    console.log('📩 Nuevo mensaje:', messages[messages.length - 1]?.content);

    // Obtener contexto de la BD
    const context = await getCompanyContext();
    console.log('📊 Contexto obtenido:', {
      company: context.company.name,
      servicesCount: context.services.length,
      contactsCount: context.contacts.length
    });

    const systemPrompt = generateSystemPrompt(context);

    // Llamar a Ollama
    console.log('🤖 Llamando a Ollama...');
    const response = await ollama.chat({
      model: process.env.OLLAMA_MODEL || 'gemma2:2b',
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        ...messages
      ],
      stream: false,
      options: {
        temperature: 0.7,
        top_p: 0.9,
        num_predict: 300,
      }
    });

    console.log('✅ Respuesta generada exitosamente');

    res.json({
      success: true,
      message: response.message.content,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Error en chat:', error.message);
    
    // Respuesta de fallback si Ollama no está disponible
    if (error.message.includes('ECONNREFUSED') || error.message.includes('fetch failed')) {
      return res.status(503).json({
        success: false,
        error: 'El servicio de IA no está disponible en este momento',
        fallback: 'Por favor, contáctanos directamente para asistencia inmediata.',
        tip: 'Asegúrate de que Ollama esté corriendo: ollama serve'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Error al procesar el mensaje',
      details: process.env.NODE_ENV === 'development' ? error.message : 'Error interno del servidor'
    });
  }
});

// GET /api/chat/context - Ver contexto actual (para debug)
router.get('/context', async (req, res) => {
  try {
    const context = await getCompanyContext();
    res.json({
      success: true,
      context,
      stats: {
        servicesCount: context.services.length,
        contactsCount: context.contacts.length,
        hasCompanyInfo: !!context.company.name
      }
    });
  } catch (error) {
    console.error('❌ Error al obtener contexto:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener contexto',
      details: error.message
    });
  }
});

// GET /api/chat/health - Verificar si Ollama funciona
router.get('/health', async (req, res) => {
  try {
    const models = await ollama.list();
    const targetModel = process.env.OLLAMA_MODEL || 'gemma2:2b';
    const modelExists = models.models.some(m => 
      m.name.includes('gemma2') || m.name.includes(targetModel)
    );
    
    res.json({
      success: true,
      message: 'Ollama está funcionando correctamente',
      ollama: {
        url: process.env.OLLAMA_URL || 'http://localhost:11434',
        model: targetModel,
        modelInstalled: modelExists,
        availableModels: models.models.map(m => m.name).slice(0, 5)
      }
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      error: 'Ollama no está disponible',
      details: error.message,
      tips: [
        'Verifica que Ollama esté instalado: ollama --version',
        'Inicia Ollama: ollama serve',
        'Descarga el modelo: ollama pull gemma2:2b',
        'Verifica que el puerto 11434 esté disponible'
      ]
    });
  }
});

// POST /api/chat/test - Test rápido sin BD
router.post('/test', async (req, res) => {
  try {
    const response = await ollama.chat({
      model: process.env.OLLAMA_MODEL || 'gemma2:2b',
      messages: [
        { role: 'user', content: 'Di "Hola" en español' }
      ],
      stream: false
    });

    res.json({
      success: true,
      message: 'Ollama funciona correctamente',
      response: response.message.content
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al probar Ollama',
      details: error.message
    });
  }
});

module.exports = router;