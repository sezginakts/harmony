import { DEEPSEEK_API_KEY, DEEPSEEK_API_URL, DEEPSEEK_MODEL, SYSTEM_PROMPT } from '../utils/constants';

export async function sendMessage(messages, userName, userLocation) {
  const systemPrompt = SYSTEM_PROMPT
    .replace('{userName}', userName)
    .replace('{userLocation}', userLocation);

  const apiMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map((m) => ({
      role: m.isUser ? 'user' : 'assistant',
      content: m.text,
    })),
  ];

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: apiMessages,
        temperature: 0.85,
        max_tokens: 1024,
        top_p: 0.9,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`API Error ${response.status}: ${errorData}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('DeepSeek API error:', error);
    throw error;
  }
}

export async function translateText(text, targetLanguage) {
  const apiMessages = [
    {
      role: 'system',
      content: `You are a translator. Translate the following text to ${targetLanguage}. Return ONLY the translated text, nothing else.`,
    },
    { role: 'user', content: text },
  ];

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: apiMessages,
        temperature: 0.3,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) throw new Error('Translation failed');

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Translation error:', error);
    throw error;
  }
}
