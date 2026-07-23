import { google } from 'googleapis';

export default async function handler(req, res) {
  // CORS Headers (Allows fetch requests from your website)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { date } = req.query; // Format: YYYY-MM-DD

  if (!date) {
    return res.status(400).json({ error: 'Date parameter is required' });
  }

  try {
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    // Replace escaped newlines from environment variable string
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const calendarId = process.env.GOOGLE_CALENDAR_ID || 'help.linecraftai@gmail.com';

    if (!clientEmail || !privateKey || !calendarId) {
      return res.status(500).json({ error: 'Missing environment variables on Vercel' });
    }

    // Authenticate using Google Service Account
    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    const calendar = google.calendar({ version: 'v3', auth });

    // Define UTC search boundaries for the requested date
    const timeMin = new Date(`${date}T00:00:00Z`).toISOString();
    const timeMax = new Date(`${date}T23:59:59Z`).toISOString();

    // Query Google Calendar Free/Busy API
    const freeBusyRes = await calendar.freebusy.query({
      requestBody: {
        timeMin,
        timeMax,
        items: [{ id: calendarId }],
      },
    });

    const busyBlocks = freeBusyRes.data.calendars[calendarId]?.busy || [];

    // Define standard business working hours (e.g., 9:00 AM - 4:00 PM UTC start times)
    const workingHours = [9, 10, 11, 13, 14, 15, 16]; 
    const availableSlots = [];

    workingHours.forEach((hour) => {
      const hourStr = hour < 10 ? `0${hour}` : `${hour}`;
      const slotStart = new Date(`${date}T${hourStr}:00:00Z`);
      const slotEnd = new Date(slotStart.getTime() + 60 * 60 * 1000); // 60 mins

      // Check if this slot overlaps with any existing calendar event
      const isBusy = busyBlocks.some((busy) => {
        const busyStart = new Date(busy.start);
        const busyEnd = new Date(busy.end);
        return slotStart < busyEnd && slotEnd > busyStart;
      });

      if (!isBusy) {
        const displayTime = slotStart.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'UTC',
        });
        availableSlots.push({ displayTime, isoTime: slotStart.toISOString() });
      }
    });

    return res.status(200).json({ slots: availableSlots });

  } catch (error) {
    console.error('Google Calendar Error:', error);
    return res.status(500).json({ error: 'Failed to query calendar availability' });
  }
}