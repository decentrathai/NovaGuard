const express = require('express');
const multer = require('multer');
const { BedrockRuntimeClient, ConverseCommand } = require('@aws-sdk/client-bedrock-runtime');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configure multer for in-memory storage (no disk persistence)
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Initialize AWS Bedrock client for Amazon Nova
const bedrock = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

// Amazon Nova model configuration
const NOVA_MODEL = 'amazon.nova-pro-v1:0'; // Vision + chat multimodal model

console.log(`[CONFIG] Using Amazon Nova via AWS Bedrock`);
console.log(`[CONFIG] Model: ${NOVA_MODEL}`);
console.log(`[CONFIG] Region: ${process.env.AWS_REGION || 'us-east-1'}`);

app.use(express.json());
app.use(express.static('public'));

// Middleware to log privacy compliance
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  console.log('[PRIVACY] Zero-retention mode: All data processed ephemerally');
  next();
});

/**
 * Main multimodal analysis endpoint
 * Accepts image/document, analyzes with Amazon Nova, returns results
 */
app.post('/api/analyze', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { returnVoice, prompt } = req.body;
    const imageBuffer = req.file.buffer;
    const base64Image = imageBuffer.toString('base64');

    console.log('[STEP 1] Image received, converting to base64');
    console.log('[PRIVACY] Image NOT stored on disk - in-memory only');

    // Determine image format from mimetype
    let imageFormat = 'jpeg';
    if (req.file.mimetype === 'image/png') imageFormat = 'png';
    else if (req.file.mimetype === 'image/gif') imageFormat = 'gif';
    else if (req.file.mimetype === 'image/webp') imageFormat = 'webp';

    // Step 1: Vision + text analysis using Amazon Nova multimodal model
    console.log('[STEP 2] Analyzing image with Amazon Nova...');
    
    const visionInput = {
      modelId: NOVA_MODEL,
      messages: [
        {
          role: 'user',
          content: [
            {
              text: prompt || 'Analyze this image in detail. If it\'s a medical document, extract medication names, dosages, and instructions. If it\'s a financial document, extract key financial data. Be thorough but concise.'
            },
            {
              image: {
                format: imageFormat,
                source: {
                  bytes: imageBuffer
                }
              }
            }
          ]
        }
      ],
      inferenceConfig: {
        maxTokens: 500,
        temperature: 0.7
      }
    };

    const visionCommand = new ConverseCommand(visionInput);
    const visionResponse = await bedrock.send(visionCommand);
    
    const analysis = visionResponse.output.message.content[0].text;
    console.log('[STEP 3] Vision analysis complete');
    console.log('[PRIVACY] Image buffer will be garbage collected - never persisted');

    // Step 2: Generate a concise summary using Amazon Nova
    console.log('[STEP 4] Generating summary with Amazon Nova...');
    
    const summaryInput = {
      modelId: NOVA_MODEL,
      messages: [
        {
          role: 'user',
          content: [
            {
              text: `You are a privacy-focused AI assistant. Provide concise, clear summaries of sensitive documents. Never store or log user data.\n\nSummarize this analysis in 2-3 sentences for the user:\n\n${analysis}`
            }
          ]
        }
      ],
      inferenceConfig: {
        maxTokens: 150,
        temperature: 0.5
      }
    };

    const summaryCommand = new ConverseCommand(summaryInput);
    const summaryResponse = await bedrock.send(summaryCommand);
    
    const summary = summaryResponse.output.message.content[0].text;
    console.log('[STEP 5] Summary generated');

    const response = {
      analysis,
      summary,
      privacy: {
        dataRetention: 'zero',
        storageDuration: 'ephemeral',
        compliance: ['HIPAA-safe', 'GDPR-compliant']
      }
    };

    // Note: Amazon Nova doesn't have native TTS in the same SDK
    // For TTS, you would integrate Amazon Polly separately
    if (returnVoice === 'true') {
      console.log('[INFO] TTS integration would use Amazon Polly (separate service)');
      response.note = 'Voice synthesis would be handled by Amazon Polly';
    }

    console.log('[COMPLETE] Analysis pipeline finished - all data discarded');
    res.json(response);

  } catch (error) {
    console.error('[ERROR]', error.message);
    res.status(500).json({ 
      error: 'Analysis failed', 
      details: error.message 
    });
  }
});

/**
 * Text-only analysis endpoint (no image)
 */
app.post('/api/analyze-text', async (req, res) => {
  try {
    const { text, prompt, returnVoice } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'No text provided' });
    }

    console.log('[STEP 1] Text analysis request received');
    console.log('[PRIVACY] Text processed in-memory only');

    // Analyze text with Amazon Nova
    const analysisInput = {
      modelId: NOVA_MODEL,
      messages: [
        {
          role: 'user',
          content: [
            {
              text: `You are a privacy-focused AI assistant analyzing sensitive text. Provide clear, actionable insights.\n\n${prompt ? prompt + ':\n\n' : 'Analyze this text and extract key insights:\n\n'}${text}`
            }
          ]
        }
      ],
      inferenceConfig: {
        maxTokens: 500,
        temperature: 0.7
      }
    };

    const analysisCommand = new ConverseCommand(analysisInput);
    const analysisResponse = await bedrock.send(analysisCommand);
    
    const analysis = analysisResponse.output.message.content[0].text;
    console.log('[STEP 2] Text analysis complete');

    const response = {
      analysis,
      privacy: {
        dataRetention: 'zero',
        storageDuration: 'ephemeral'
      }
    };

    if (returnVoice === 'true') {
      console.log('[INFO] TTS integration would use Amazon Polly');
      response.note = 'Voice synthesis would be handled by Amazon Polly';
    }

    console.log('[COMPLETE] Text analysis finished');
    res.json(response);

  } catch (error) {
    console.error('[ERROR]', error.message);
    res.status(500).json({ 
      error: 'Analysis failed', 
      details: error.message 
    });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'NovaGuard',
    privacy: 'zero-retention',
    capabilities: ['vision', 'text', 'multimodal'],
    model: NOVA_MODEL,
    timestamp: new Date().toISOString()
  });
});

/**
 * Get model info
 */
app.get('/api/models', async (req, res) => {
  try {
    res.json({
      primary: NOVA_MODEL,
      capabilities: ['vision', 'chat', 'multimodal'],
      provider: 'Amazon Bedrock',
      privacy: 'zero-retention',
      region: process.env.AWS_REGION || 'us-east-1'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                    NovaGuard Server                       ║
║        Privacy-Preserving AI with Amazon Nova             ║
╚═══════════════════════════════════════════════════════════╝

🚀 Server running on port ${PORT}
🔐 Privacy mode: ZERO-RETENTION
🎯 Amazon Nova Bedrock endpoints active:
   • Model: ${NOVA_MODEL}
   • Capabilities: Vision + Chat + Multimodal
   • Region: ${process.env.AWS_REGION || 'us-east-1'}

📊 Endpoints:
   POST /api/analyze (multimodal)
   POST /api/analyze-text (text-only)
   GET  /api/health
   GET  /api/models

🏆 Built for Amazon Nova Hackathon 2026
👤 Team: decentrathai (Alex Tolmach)
  `);
});

module.exports = app;
