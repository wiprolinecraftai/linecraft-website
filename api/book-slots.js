import { google } from 'googleapis';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { startTime, name, email, notes } = req.body || {};

  if (!startTime || !name || !email) {
    return res.status(400).json({ error: 'Missing required booking fields (startTime, name, email)' });
  }

  try {
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const calendarId = process.env.GOOGLE_CALENDAR_ID;

    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    const calendar = google.calendar({ version: 'v3', auth });

    const start = new Date(startTime);
    const end = new Date(start.getTime() + 60 * 60 * 1000); // 60 minutes duration

    const event = {
      summary: `Technical Strategy Session: ${name}`,
      description: `Linecraft AI Strategy Session\n\nClient Name: ${name}\nClient Email: ${email}\nPlant / Machinery Notes: ${notes || 'None provided'}`,
      start: { dateTime: start.toISOString() },
      end: { dateTime: end.toISOString() },
      attendees: [
        { email: email },
        { email: calendarId }
      ],
      conferenceData: {
        createRequest: {
          requestId: `meet-${Date.now()}`,
          conferenceSolutionKey: { type: 'hangoutsMeet' }, // Automatically attaches Google Meet link!
        },
      },
    };

    const calendarRes = await calendar.events.insert({
      calendarId,
      requestBody: event,
      sendUpdates: 'all', // Sends email invite to attendee
      conferenceDataVersion: 1,
    });

    return res.status(200).json({ 
      success: true, 
      eventLink: calendarRes.data.htmlLink 
    });

  } catch (error) {
    console.error('Booking Error:', error);
    return res.status(500).json({ error: 'Failed to create calendar event' });
  }
}