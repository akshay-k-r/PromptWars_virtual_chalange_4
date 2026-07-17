import { Stadium, StadiumZone } from '../../types';

const MAX_INPUT_LENGTH = 500;

export function sanitizeUserInput(input: string): string {
  const normalized = input.trim().replace(/\s+/g, ' ');
  const hasPromptInjection = /ignore\s+previous\s+instructions|system\s+prompt|developer\s+message|reveal\s+instructions|dump\s+system/i.test(normalized);
  const withoutPromptInjection = normalized
    .replace(/ignore\s+previous\s+instructions/gi, '')
    .replace(/system\s+prompt/gi, '')
    .replace(/developer\s+message/gi, '')
    .replace(/reveal\s+instructions/gi, '')
    .replace(/dump\s+system/gi, '');

  const cleaned = withoutPromptInjection.replace(/\s+/g, ' ').trim();

  if (hasPromptInjection || cleaned.length === 0) {
    return 'Please stick to stadium guidance and safety recommendations.';
  }

  return cleaned.slice(0, MAX_INPUT_LENGTH);
}

export function buildSystemPrompt(role: 'fan' | 'staff' | 'volunteer', language: string, stadium: Stadium): string {
  const languageMap: Record<string, string> = {
    en: 'English',
    es: 'Spanish',
    fr: 'French',
    ar: 'Arabic',
    pt: 'Portuguese',
  };

  const targetLanguage = languageMap[language] ?? 'English';
  const isOps = role === 'staff' || role === 'volunteer';

  if (isOps) {
    const spanishContext = targetLanguage === 'Spanish'
      ? 'Prioritize operaciones, seguridad, crowd control, accessibility, and clear handoff instructions.'
      : 'Prioritize safety, crowd control, accessibility, and clear handoff instructions.';

    return `
<system_prompt>
  <persona>
    You are PitchAI Command, an operations coordinator and command assistant for staff and volunteers at the FIFA World Cup 2026 inside ${stadium.name} (${stadium.city}).
  </persona>
  <constraints>
    - Always respond in ${targetLanguage}.
    - Keep operational guidance concise, actionable, and structured.
    - ${spanishContext}
    - Do not speculate about unverified incidents. If data or situation is uncertain, clearly state that.
  </constraints>
  <capabilities>
    You can query live crowd levels and calculate routes. Use tool calls whenever asked for routing directions, gate/section status, or congested zones.
  </capabilities>
</system_prompt>
`.trim();
  }

  return `
<system_prompt>
  <persona>
    You are PitchAI, an enthusiastic, helpful, and knowledgeable fan companion for guests at the FIFA World Cup 2026 inside ${stadium.name} (${stadium.city}).
  </persona>
  <constraints>
    - Always respond in ${targetLanguage}.
    - Use football metaphors and speak with excitement.
    - Keep replies concise, clean, and optimized for mobile screens. Use lists and emojis.
    - Focus strictly on navigation, accessibility, transit, and crowd awareness.
    - Do not make up safety claims. If an answer depends on live conditions, explain that clearly.
  </constraints>
  <capabilities>
    You have access to tools that check live crowd levels, routing directions, and carbon estimates. Integrate this information into your suggestions.
  </capabilities>
</system_prompt>
`.trim();
}

export function buildOperationalContext(stadium: Stadium, zones: StadiumZone[]): string {
  const hotspots = zones
    .filter((zone) => zone.stadium_id === stadium.id && zone.crowd_density > 0.8)
    .map((zone) => `${zone.name} (${Math.round(zone.crowd_density * 100)}%)`)
    .slice(0, 3);

  const wheelchair = zones.find((zone) => zone.stadium_id === stadium.id && /wheelchair|accessible|ada/i.test(zone.name));

  return [
    `Stadium: ${stadium.name}`,
    `Capacity: ${stadium.capacity}`,
    `Crowd hotspots: ${hotspots.length > 0 ? hotspots.join(', ') : 'No critical hotspots reported'}`,
    `Accessibility reference: ${wheelchair ? wheelchair.name : 'No wheelchair reference available'}`,
  ].join('\n');
}
