import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { z } from 'zod';
import { MOCK_ZONES, MOCK_STADIUMS, getSimulatedRoute, getTransportOptions } from '../../../lib/mock-db';
import { buildOperationalContext, buildSystemPrompt, sanitizeUserInput } from '../../../lib/ai/guardrails';
import { buildOperationalGuidance, formatOperationalReply } from '../../../lib/ai/operations';
import { auth } from '../../../auth';

// Force dynamic execution for API routes
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { messages, role: requestedRole = 'fan', language = 'en', stadiumId } = await req.json();
    const session = await auth();

    // Secure operational role request by checking active NextAuth session
    let role: 'fan' | 'staff' | 'volunteer' = 'fan';
    if (requestedRole === 'staff' || requestedRole === 'volunteer') {
      if (session?.user) {
        role = requestedRole;
      } else {
        console.warn(`Blocked unauthenticated role escalation attempt to '${requestedRole}'`);
      }
    }

    const currentStadium = MOCK_STADIUMS.find(s => s.id === stadiumId) || MOCK_STADIUMS[0];
    const sanitizedMessages = Array.isArray(messages)
      ? messages.map((message: { role?: string; content?: string }) => ({
          ...message,
          content: typeof message.content === 'string'
            ? sanitizeUserInput(message.content)
            : message.content,
        }))
      : messages;

    // 1. Check if Gemini API key is configured
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Simulate word-by-word streaming fallback for immediate local testing
      const roleText = role === 'staff' ? 'Staff Operations Lead' : 'FIFA 2026 Fan Companion';
      const instructions = `⚠️ **System Note**: No \`GEMINI_API_KEY\` was found in \`.env.local\`. 

To activate true GenAI features, please add:
\`\`\`env
GEMINI_API_KEY=your_actual_gemini_api_key
\`\`\`
to your local environmental files.

***

[Mock Assistant - ${roleText} (${language.toUpperCase()})]:
Hello! Welcome to **${currentStadium.name}** in ${currentStadium.city}! I am PitchAI, running in local fallback mode.

Here is some current info about this arena:
- **Capacity**: ${currentStadium.capacity.toLocaleString()} seats.
- **Top hotspots**: Verizon Gate (Gate B) and the Official FIFA Fan Shop are currently very busy (over 85% crowd level).
- **Accessible path recommendation**: Wheelchair access center is open near the Welcoming Gate (Gate D).

Ask me how to get to your section or check the sustainability hub for transit options!`;

      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          const chunks = instructions.split(' ');
          for (const chunk of chunks) {
            controller.enqueue(encoder.encode(chunk + ' '));
            // Simulate natural typing delay
            await new Promise(resolve => setTimeout(resolve, 20));
          }
          controller.close();
        }
      });

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        }
      });
    }

    const systemPrompt = `${buildSystemPrompt(role, language, currentStadium)}\n\nOperational context:\n${buildOperationalContext(currentStadium, MOCK_ZONES)}`;
    const operationalGuidance = buildOperationalGuidance(
      typeof sanitizedMessages.at(-1)?.content === 'string' ? sanitizedMessages.at(-1).content : '',
      role,
      currentStadium,
      MOCK_ZONES,
    );
    const operationalInstruction = formatOperationalReply(operationalGuidance);

    // 3. Invoke streamText using Gemini API
    const result = streamText({
      model: google('gemini-1.5-flash'),
      messages: sanitizedMessages,
      system: `${systemPrompt}\n\nOperational instruction:\n${operationalInstruction}`,
      tools: {
        getCrowdLevels: {
          description: 'Get simulated live crowd density levels and gate/section status for the active stadium.',
          inputSchema: z.object({
            stadiumId: z.string(),
          }),
          execute: async ({ stadiumId }: { stadiumId: string }) => {
            const zones = MOCK_ZONES.filter(z => z.stadium_id === stadiumId);
            return {
              stadiumName: MOCK_STADIUMS.find(s => s.id === stadiumId)?.name || 'Stadium',
              zones: zones.map(z => ({
                id: z.id,
                name: z.name,
                type: z.type,
                densityPercent: Math.round(z.crowd_density * 100),
                status: z.status,
              })),
            };
          },
        },
        getDirections: {
          description: 'Calculate walking directions, estimated durations, and accessibility pathways between two gates or sections.',
          inputSchema: z.object({
            startZoneId: z.string(),
            endZoneId: z.string(),
            wheelchairPreferred: z.boolean().default(false),
          }),
          execute: async ({ 
            startZoneId, 
            endZoneId, 
            wheelchairPreferred 
          }: { 
            startZoneId: string; 
            endZoneId: string; 
            wheelchairPreferred: boolean; 
          }) => {
            const startZone = MOCK_ZONES.find(z => z.id === startZoneId);
            const endZone = MOCK_ZONES.find(z => z.id === endZoneId);

            if (!startZone || !endZone) {
              return { error: 'Invalid start or destination zone selected.' };
            }

            const route = getSimulatedRoute(startZone, endZone, wheelchairPreferred);
            return {
              start: startZone.name,
              destination: endZone.name,
              timeMinutes: route.estimatedTime,
              description: route.pathDescription,
              warnings: route.warnings,
              wheelchairFriendly: route.wheelchairPreferred,
            };
          },
        },
        getSustainabilityTips: {
          description: 'Retrieve eco-friendly transportation modes and carbon footprint estimates for traveling to the stadium.',
          inputSchema: z.object({
            stadiumId: z.string(),
            mode: z.enum(['bus', 'train', 'rideshare', 'walk', 'bicycle']).optional(),
          }),
          execute: async ({ 
            stadiumId, 
            mode 
          }: { 
            stadiumId: string; 
            mode?: 'bus' | 'train' | 'rideshare' | 'walk' | 'bicycle' 
          }) => {
            let options = getTransportOptions(stadiumId);
            if (mode) {
              options = options.filter(o => o.mode === mode);
            }
            return {
              stadiumName: MOCK_STADIUMS.find(s => s.id === stadiumId)?.name || 'Stadium',
              options,
            };
          },
        },
      },
    });

    return result.toTextStreamResponse();
  } catch (error: unknown) {
    const err = error as Error;
    console.error('API Error in chat handler:', err);
    return new Response(JSON.stringify({ error: err?.message || 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
