// app/api/book/route.ts
import { google } from 'googleapis';
import { NextResponse } from 'next/server';

const BARBER_CALENDARS: Record<string, string | undefined> = {
  'João Cabral':    process.env.CAL_JOAO_CABRAL,
  'João Cheira':    process.env.CAL_JOAO_CHEIRA,
  'Vítor Santos':   process.env.CAL_VITOR_SANTOS,
  'António Garcia': process.env.CAL_ANTONIO_GARCIA,
  'David Matos':    process.env.CAL_DAVID_MATOS,
  'Davi Martins':   process.env.CAL_DAVI_MARTINS,
};

export async function POST(req: Request) {
  // 1. Verificação de Content-Type
  const contentType = req.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json({ message: 'Bad Request' }, { status: 400 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: 'Body inválido.' }, { status: 400 });
  }

  try {
    const {
      clientName,
      clientPhone,
      services,
      barberId,
      date,
      time,
      notes,
    } = body;

    // 2. Validação de campos obrigatórios
    if (!clientName || !clientPhone || !date || !time || !services || services.length === 0) {
      return NextResponse.json(
        { message: 'Dados incompletos para a marcação.' },
        { status: 400 }
      );
    }

    // 3. Cálculo de Duração e Nomes dos Serviços
    const totalDuration = services.reduce((acc: number, s: any) => acc + (s.duration || 30), 0);
    const serviceNames = services.map((s: any) => s.name).join(' + ');

    // 4. Configuração de Autenticação (Lê das Env Vars do Servidor)
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;

    if (!privateKey || !clientEmail) {
      console.error('ERRO: Credenciais Google não encontradas no ambiente.');
      return NextResponse.json({ message: 'Erro de configuração no servidor.' }, { status: 500 });
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    const calendar = google.calendar({ version: 'v3', auth });

    // 5. Definição do Calendário de Destino
    // Tenta o ID do barbeiro específico, se não houver, usa o ID geral, se não houver, usa 'primary'
    const calendarId = BARBER_CALENDARS[barberId] || process.env.GOOGLE_CALENDAR_ID || 'primary';

    // 6. Datas de Início e Fim
    const startDateTime = new Date(`${date}T${time}:00`);
    const endDateTime = new Date(startDateTime.getTime() + totalDuration * 60000);

    // 7. Objeto do Evento
    const event = {
      summary: `ALTA: ${clientName} (${serviceNames})`,
      description: `
Cliente: ${clientName}
Telemóvel: ${clientPhone}
Barbeiro: ${barberId}
Serviços: ${serviceNames}
Notas: ${notes || 'Sem observações'}
      `.trim(),
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: 'Europe/Lisbon',
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: 'Europe/Lisbon',
      },
      // Notificações para o teu email (opcional)
      reminders: {
        useDefault: true,
      },
    };

    // 8. Inserção no Google Calendar
    await calendar.events.insert({
      calendarId,
      requestBody: event,
    });

    return NextResponse.json({ success: true, message: 'Marcação concluída com sucesso!' });

  } catch (error: any) {
    console.error('ERRO DETETADO NO GOOGLE CALENDAR:', error.message);
    return NextResponse.json(
      { message: 'Erro ao comunicar com o Google Calendar.', details: error.message },
      { status: 500 }
    );
  }
}