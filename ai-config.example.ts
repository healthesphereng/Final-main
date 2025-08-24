// AI Configuration Example
// Copy this file to ai-config.ts and fill in your API keys

export const aiConfig = {
  // Set AI_PROVIDER to one of: 'openai', 'anthropic', 'google', 'mock'
  provider: 'mock' as const,
  
  // OpenAI Configuration (if using OpenAI)
  openai: {
    apiKey: 'your_openai_api_key_here',
    model: 'gpt-3.5-turbo',
  },
  
  // Anthropic Configuration (if using Anthropic)
  anthropic: {
    apiKey: 'your_anthropic_api_key_here',
    model: 'claude-3-sonnet-20240229',
  },
  
  // Google AI Configuration (if using Google AI)
  googleAI: {
    apiKey: 'your_google_ai_api_key_here',
    model: 'gemini-2.0-flash',
  },
};

// Usage:
// 1. Copy this file to ai-config.ts
// 2. Fill in your API keys
// 3. Set the provider to your preferred AI service
// 4. The AI service will automatically use the configured provider
