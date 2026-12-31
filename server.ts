import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { TRUST_SYSTEM_INSTRUCTION } from './server/trustKnowledge.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

interface IncomingMessage {
  role: 'user' | 'assistant';
  text: string;
}

async function generateTrustReply(
  messages: IncomingMessage[]
): Promise<{ ok: true; reply: string } | { ok: false; status: number; error: string }> {
  const ai = getGeminiClient();
  if (!ai) {
    return {
      ok: false,
      status: 503,
      error:
        'Automated assistant is currently unavailable. Please configure GEMINI_API_KEY in Settings > Secrets, or reach our secretariat directly via WhatsApp, Messenger, email (info@afzalcharitabletrust.org), or hotline (09617401208).',
    };
  }

  const rawSanitized = messages
    .filter(
      (m): m is IncomingMessage =>
        Boolean(m) &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.text === 'string' &&
        m.text.trim().length > 0
    )
    .slice(-12)
    .map((m) => ({
      role: m.role,
      text: m.text.trim().slice(0, 1500),
    }));

  // Collapse consecutive same-role messages so retries never produce invalid turn order.
  const sanitized: IncomingMessage[] = [];
  for (const msg of rawSanitized) {
    const prev = sanitized[sanitized.length - 1];
    if (prev && prev.role === msg.role) {
      prev.text = `${prev.text}\n${msg.text}`.slice(0, 2000);
    } else {
      sanitized.push({ ...msg });
    }
  }

  while (sanitized.length > 0 && sanitized[0].role !== 'user') {
    sanitized.shift();
  }

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
    return {
      ok: false,
      status: 400,
      error: 'Please enter a message before sending.',
    };
  }

  try {
    const input =
      sanitized.length === 1
        ? sanitized[0].text
        : sanitized.map((m) =>
            m.role === 'user'
              ? {
                  type: 'user_input' as const,
                  content: [{ type: 'text' as const, text: m.text }],
                }
              : {
                  type: 'model_output' as const,
                  content: [{ type: 'text' as const, text: m.text }],
                }
          );

    const interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      input,
      system_instruction: TRUST_SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'minimal',
      },
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      return {
        ok: false,
        status: 502,
        error: 'The assistant returned an empty response. Please try rephrasing your question.',
      };
    }

    return { ok: true, reply };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    const statusMatch = message.match(/\b(400|401|403|404|429|500|502|503)\b/);
    const code = statusMatch ? Number(statusMatch[1]) : 500;

    if (code === 403 || code === 400 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(message)) {
      return {
        ok: false,
        status: code,
        error:
          'Unable to verify the assistant API key. Please check your key in Settings > Secrets.',
      };
    }
    if (code === 429 || /RESOURCE_EXHAUSTED/i.test(message)) {
      return {
        ok: false,
        status: 429,
        error:
          'The assistant has reached its temporary usage limit. Please try again shortly or message us directly on WhatsApp or Messenger.',
      };
    }
    console.error('[chat] Gemini interaction failed:', message);
    return {
      ok: false,
      status: 502,
      error:
        'Unable to reach the assistant right now. You can continue immediately via WhatsApp, Messenger, or hotline 09617401208.',
    };
  }
}

async function sendWhatsAppReply(to: string, text: string): Promise<void> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) return;

  const response = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { body: text },
    }),
  });
  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    console.error('[webhook] WhatsApp send failed:', response.status, errText);
  }
}

async function sendMessengerReply(recipientId: string, text: string): Promise<void> {
  const token = process.env.MESSENGER_PAGE_ACCESS_TOKEN;
  if (!token) return;

  const response = await fetch(
    `https://graph.facebook.com/v21.0/me/messages?access_token=${encodeURIComponent(token)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipient: { id: recipientId },
        message: { text },
      }),
    }
  );
  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    console.error('[webhook] Messenger send failed:', response.status, errText);
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (err && typeof err === 'object' && 'status' in err && (err as { status?: number }).status === 400 && req.path.startsWith('/api/')) {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
    next(err);
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const result = await generateTrustReply(messages);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ reply: result.reply });
  });

  // Meta Webhook verification (WhatsApp Business Cloud API & Facebook Messenger)
  app.get('/api/webhooks/meta', (req: Request, res: Response) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    const verifyToken = process.env.META_VERIFY_TOKEN;

    if (mode === 'subscribe' && verifyToken && token === verifyToken && typeof challenge === 'string') {
      res.status(200).send(challenge);
      return;
    }
    res.sendStatus(403);
  });

  // Meta Webhook inbound messages handler
  app.post('/api/webhooks/meta', async (req: Request, res: Response) => {
    res.sendStatus(200);
    const body = req.body;
    if (!body || typeof body !== 'object') return;

    try {
      // WhatsApp Cloud API payload
      if (body.object === 'whatsapp_business_account' && Array.isArray(body.entry)) {
        for (const entry of body.entry) {
          const changes = Array.isArray(entry?.changes) ? entry.changes : [];
          for (const change of changes) {
            const messages = Array.isArray(change?.value?.messages) ? change.value.messages : [];
            for (const msg of messages) {
              if (msg?.type === 'text' && typeof msg?.from === 'string' && typeof msg?.text?.body === 'string') {
                const replyResult = await generateTrustReply([{ role: 'user', text: msg.text.body }]);
                const replyText = replyResult.ok
                  ? replyResult.reply
                  : 'Thank you for contacting Afzal Charitable Trust. Please reach our secretariat at info@afzalcharitabletrust.org or call 09617401208.';
                await sendWhatsAppReply(msg.from, replyText);
              }
            }
          }
        }
      }

      // Facebook Messenger payload
      if (body.object === 'page' && Array.isArray(body.entry)) {
        for (const entry of body.entry) {
          const events = Array.isArray(entry?.messaging) ? entry.messaging : [];
          for (const event of events) {
            const senderId = event?.sender?.id;
            const text = event?.message?.text;
            if (typeof senderId === 'string' && typeof text === 'string' && !event?.message?.is_echo) {
              const replyResult = await generateTrustReply([{ role: 'user', text }]);
              const replyText = replyResult.ok
                ? replyResult.reply
                : 'Thank you for contacting Afzal Charitable Trust. Please reach our secretariat at info@afzalcharitabletrust.org or call 09617401208.';
              await sendMessengerReply(senderId, replyText);
            }
          }
        }
      }
    } catch (err) {
      console.error('[webhook] Failed handling Meta event:', err);
    }
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, HOST, () => {
    console.log(`Afzal Charitable Trust server listening on http://${HOST}:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
