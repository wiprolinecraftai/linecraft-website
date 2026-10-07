export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { email, name, notes } = req.body || {};

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    // Hardcoded per project owner's request; TEAMS_WEBHOOK_URL env var overrides it if set
    const webhookUrl = process.env.TEAMS_WEBHOOK_URL || 'https://defaultdfc4fa8bfcad4fbbb659e15549f43d.a5.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/08/workflows/e753e1ee656a4727918aaca7f336f42b/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=GfcydyDFucQUreKY1fzdmnqHIN2rcAIlzjy3cIcKjdw';

    // Adaptive Card wrapped in the envelope expected by the Teams webhook trigger
    const teamsMessage = {
      type: 'message',
      attachments: [
        {
          contentType: 'application/vnd.microsoft.card.adaptive',
          contentUrl: null,
          content: {
            $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
            type: 'AdaptiveCard',
            version: '1.4',
            body: [
              {
                type: 'TextBlock',
                text: "🚀 New Lead Received from Linecraft AI's Website!",
                weight: 'Bolder',
                size: 'Medium',
                wrap: true
              },
              {
                type: 'FactSet',
                facts: [
                  { title: 'Email', value: String(email) },
                  { title: 'Name', value: String(name || 'Not provided') }
                ]
              },
              { type: 'TextBlock', text: 'Notes / Requirements', weight: 'Bolder', spacing: 'Medium' },
              { type: 'TextBlock', text: String(notes || 'None provided'), wrap: true }
            ]
          }
        }
      ]
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(teamsMessage)
    });

    if (!response.ok) {
      console.error('Teams webhook responded with', response.status, await response.text());
      return res.status(502).json({ error: 'Failed to send notification' });
    }

    return res.status(200).json({ success: true });

  } catch (error) {
    console.error('Teams Notification Error:', error);
    return res.status(500).json({ error: 'Failed to send notification' });
  }
}
