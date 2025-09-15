import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Groq } from 'groq-sdk';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Initialize Groq SDK with API key
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.post('/chat', async (req, res) => {
  const userMessage = req.body.userMessage;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a friendly chatbot.'
        },
        {
          role: 'user',
          content: userMessage
        }
      ],
      model: 'deepseek-r1-distill-llama-70b',
      temperature: 0.6,
      max_completion_tokens: 4096,
      top_p: 0.95,
      stream: false // set to true only if you handle streaming on frontend
    });

    const botReply = chatCompletion.choices[0].message.content;
    res.json({ botReply });

  } catch (error) {
    console.error('Groq API Error:', error);
    res.status(500).json({ botReply: 'Error: Could not get response from AI.' });
  }
});

app.listen(PORT, () => {
  console.log(`Chatbot backend is running at http://localhost:${PORT}`);
});
