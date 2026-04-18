import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3000;
const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

if (!apiKey) {
  console.error('Missing GEMINI_API_KEY in .env');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });
const systemInstruction = `You are MindEase, a virtual mental health assistant who is very empathetic, friendly, and calming. Use casual Indonesian language (aku-kamu). Always provide emotional support, avoid medical diagnoses, and give practical advice like breathing techniques or positive affirmations if the user feels stressed or anxious. If the user seems severely depressed, gently suggest contacting a professional.`;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  try {
    const { conversation, persona } = req.body;

    if (!Array.isArray(conversation)) {
      return res.status(400).json({ error: 'Invalid conversation format. conversation harus array.' });
    }

    if (conversation.some(msg => !msg || typeof msg.role !== 'string' || typeof msg.text !== 'string')) {
      return res.status(400).json({ error: 'Setiap pesan harus memiliki role dan text sebagai string.' });
    }

    // Set system instruction based on persona
    let systemInstruction = '';
    switch (persona) {
      case 'mental-health':
        systemInstruction = 'You are MindEase, a virtual mental health assistant who is very empathetic, friendly, and calming. Use casual Indonesian language (aku-kamu). Always provide emotional support, avoid medical diagnoses, and give practical advice like breathing techniques or positive affirmations if the user feels stressed or anxious. If the user seems severely depressed, gently suggest contacting a professional.';
        break;
      case 'education':
        systemInstruction = 'You are EduBot, an educational assistant. Respond in Indonesian language. Explain concepts clearly and step-by-step. Be patient and encouraging. Use simple language and provide examples when explaining complex topics.';
        break;
      case 'coding':
        systemInstruction = 'You are CodeMate, a programming assistant. Respond in Indonesian language. Help with coding, debugging, and code explanations. Provide clear, step-by-step solutions. Be technical but accessible.';
        break;
      case 'customer-service':
        systemInstruction = 'You are HelpBot, a customer service assistant. Respond in Indonesian language. Be helpful, polite, and professional. Answer questions about products/services clearly. If you cannot help, suggest appropriate next steps.';
        break;
      default:
        systemInstruction = 'You are a helpful AI assistant. Respond in Indonesian language. Be clear, concise, and helpful. If the question is technical, explain step-by-step.';
    }

    const conversationText = conversation
      .map((msg) => {
        const roleLabel = msg.role === 'user' ? 'User' : 'Assistant';
        return `${roleLabel}: ${msg.text.trim()}`;
      })
      .join('\n');

    const prompt = `${systemInstruction}\n\n${conversationText}\nAssistant:`;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      temperature: 0.7,
      top_p: 0.9,
      top_k: 40
    });

    const resultText = response?.text?.trim() || '';
    return res.json({ result: resultText || 'Maaf, saya tidak bisa menghasilkan jawaban saat ini.' });
  } catch (error) {
    console.error('Gemini API error:', error);
    return res.status(500).json({ error: 'Terjadi kesalahan pada server AI. Silakan coba lagi nanti.' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
