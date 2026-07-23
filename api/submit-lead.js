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
    const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL || 'https://hooks.slack.com/services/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';

    if (!slackWebhookUrl) {
      console.error('Missing SLACK_WEBHOOK_URL environment variable');
      return res.status(500).json({ error: 'Server configuration error' });
    }

    // Send formatted message block to Slack channel
    const slackMessage = {
      text: `🚀 *New Expert Consultation Lead!*`,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `🚀 *New Lead Received from Linecraft AI Website!*`
          }
        },
        {
          type: 'section',
          fields: [
            { type: 'mrkdwn', text: `*Email:*\n${email}` },
            { type: 'mrkdwn', text: `*Name:*\n${name || 'Not provided'}` }
          ]
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `*Notes / Requirements:*\n${notes || 'None provided'}`
          }
        }
      ]
    };

    await fetch(slackWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(slackMessage)
    });

    return res.status(200).json({ success: true });

  } catch (error) {
    console.error('Slack Notification Error:', error);
    return res.status(500).json({ error: 'Failed to send notification' });
  }
}