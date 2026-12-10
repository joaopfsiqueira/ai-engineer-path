import { createOpenAI } from '@ai-sdk/openai';
import dotenv from 'dotenv';

dotenv.config(); // Load environment variables from .env file

if (!process.env.OPENAI_API_KEY) {
  throw new Error('Missing OPENAI_API_KEY environment variable');
}

export const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
