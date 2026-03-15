import { DEEPSEEK_API_KEY, DEEPSEEK_API_URL, DEEPSEEK_MODEL, ANALYSIS_PROMPT } from '../utils/constants';

export async function analyzeConversation(messages) {
  if (!messages || messages.length < 4) return null;

  const userMessages = messages.filter((m) => m.isUser);
  if (userMessages.length < 2) return null;

  const conversationText = messages
    .map((m) => `${m.isUser ? 'Kullanici' : 'Harmony'}: ${m.text}`)
    .join('\n');

  const prompt = ANALYSIS_PROMPT.replace('{conversation}', conversationText);

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: [
          { role: 'system', content: 'Sen bir psikolojik analiz uzmanissin. Sadece JSON formatinda yanit ver.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.4,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) throw new Error('Analysis failed');

    const data = await response.json();
    const content = data.choices[0].message.content;

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid JSON response');

    const result = JSON.parse(jsonMatch[0]);

    return {
      edebiRate: Math.min(100, Math.max(0, result.edebiRate || 0)),
      deepRate: Math.min(100, Math.max(0, result.deepRate || 0)),
      mizahRate: Math.min(100, Math.max(0, result.mizahRate || 0)),
      maskRate: Math.min(100, Math.max(0, result.maskRate || 0)),
      hiddenIntention: result.hiddenIntention || '',
      bigFive: {
        openness: Math.min(100, Math.max(0, result.bigFive?.openness || 0)),
        conscientiousness: Math.min(100, Math.max(0, result.bigFive?.conscientiousness || 0)),
        extraversion: Math.min(100, Math.max(0, result.bigFive?.extraversion || 0)),
        agreeableness: Math.min(100, Math.max(0, result.bigFive?.agreeableness || 0)),
        neuroticism: Math.min(100, Math.max(0, result.bigFive?.neuroticism || 0)),
      },
    };
  } catch (error) {
    console.error('Analysis error:', error);
    return null;
  }
}
