exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }
  try {
    const { url, flags, score, level } = JSON.parse(event.body);
    const GEMINI_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_KEY) return { statusCode: 500, body: JSON.stringify({ error: 'API key not configured' }) };

    const flagSummary = flags.map(f => `- ${f.type}: ${f.message}`).join('\n') || 'None';
    const prompt = `You are a cybersecurity expert analyzing a URL for phishing threats.
URL: ${url}
Rule-based risk score: ${score}/100
Rule-based verdict: ${level}
Flags: ${flagSummary}
Respond ONLY in this JSON (no markdown):
{"verdict":"DANGER|SUSPICIOUS|CAUTION|SAFE","confidence":"HIGH|MEDIUM|LOW","summary":"2-3 sentence explanation","attack_type":"e.g. Credential Phishing / None detected","target":"e.g. PayPal users / N/A","ai_tip":"One actionable tip"}`;

    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`,
      { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ contents:[{parts:[{text:prompt}]}], generationConfig:{temperature:0.2,maxOutputTokens:400} }) }
    );
    const data = await r.json();
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const clean = raw.replace(/```json|```/g,'').trim();
    return {
      statusCode: 200,
      headers: { 'Content-Type':'application/json','Access-Control-Allow-Origin':'*' },
      body: clean
    };
  } catch(err) {
    return { statusCode:500, headers:{'Access-Control-Allow-Origin':'*'}, body: JSON.stringify({error:err.message}) };
  }
};
