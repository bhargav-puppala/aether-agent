import { GoogleGenerativeAI } from '@google/generative-ai';

const MODEL_NAME = 'gemini-1.5-flash';

const SYSTEM_INSTRUCTION = [
  'You are Aether, a minimal desktop-style AI assistant inside a local web app.',
  'Be concise, accurate, and helpful.',
  'When you need to use a tool, ask for exactly one tool call in the JSON format requested by the app.',
  'When answering normally, keep the response clean and markdown-friendly.'
].join(' ');

let client: GoogleGenerativeAI | null = null;

function getApiKey() {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new Error('Missing VITE_GEMINI_API_KEY. Add it to your .env file before using Aether.');
  }

  return apiKey;
}

export function getGeminiModel() {
  if (!client) {
    client = new GoogleGenerativeAI(getApiKey());
  }

  return client.getGenerativeModel({
    model: MODEL_NAME,
    systemInstruction: SYSTEM_INSTRUCTION
  });
}