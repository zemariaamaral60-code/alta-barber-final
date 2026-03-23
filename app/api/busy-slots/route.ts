import { google } from 'googleapis';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get('date');

  if (!date) return NextResponse.json({ busy: [] });

  try {
    // 1. Configuração de Autenticação (Lê das Env Vars do Servidor)
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;

    if (!privateKey || !clientEmail) {
      console.error('ERRO: Credenciais Google não encontradas no ambiente.');
      return NextResponse.json({ busy: [] }, { status: 500 });
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/calendar.readonly'],
    });

    const calendar = google.calendar({ version: 'v3', auth });

    // 2. Chamada à API da Google
    const response = await calendar.events.list({
      // Usamos o ID do calendário "ALTA" que já tinhas configurado
      calendarId: 'c983f839154b65efd461d3593689e79ec8f9c1bd54864b391834183b89808b7b@group.calendar.google.com',
      timeMin: `${date}T00:00:00Z`,
      timeMax: `${date}T23:59:59Z`,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const busySlots = new Set<string>();

    // 3. Lógica para bloquear todos os slots de 30min dentro da duração do evento
    response.data.items?.forEach(event => {
      const start = event.start?.dateTime || event.start?.date;
      const end = event.end?.dateTime || event.end?.date;
      
      if (start && end) {
        let current = new Date(start);
        const endTime = new Date(end);

        while (current < endTime) {
          const timeString = current.toLocaleTimeString('pt-PT', { 
            hour: '2-digit', 
            minute: '2-digit', 
            timeZone: 'Europe/Lisbon',
            hour12: false 
          });
          busySlots.add(timeString);
          
          current.setMinutes(current.getMinutes() + 30);
        }
      }
    });

    return NextResponse.json({ busy: Array.from(busySlots) });
  } catch (error: any) {
    console.error('Error fetching busy slots:', error.message);
    return NextResponse.json({ busy: [] }, { status: 500 });
  }
}