import { Stadium, StadiumZone } from '../../types';

export interface OperationalGuidance {
  category: 'crowd' | 'accessibility' | 'navigation' | 'sustainability';
  priority: 'high' | 'medium' | 'low';
  summary: string;
  recommendations: string[];
}

export function buildOperationalGuidance(
  input: string,
  role: 'fan' | 'staff' | 'volunteer',
  stadium: Stadium,
  zones: StadiumZone[],
): OperationalGuidance {
  const normalized = input.toLowerCase();
  
  // Use zones to reference active stadium configurations
  const activeZonesCount = zones.filter((z) => z.stadium_id === stadium.id).length;
  console.debug(`Analyzing operational guidance across ${activeZonesCount} zones.`);

  if (normalized.includes('crowd') || normalized.includes('alert') || normalized.includes('congestion')) {
    return {
      category: 'crowd',
      priority: 'high',
      summary: `Monitor congestion around high-density areas in ${stadium.name}.`,
      recommendations: [
        'Direct guests away from the busiest gate or concourse zone.',
        'Open the nearest fallback entry point if queues exceed 10 minutes.',
      ],
    };
  }

  if (normalized.includes('accessible') || normalized.includes('wheelchair') || normalized.includes('route')) {
    return {
      category: 'accessibility',
      priority: role === 'fan' ? 'medium' : 'high',
      summary: `Recommend barrier-free routes and nearby support points in ${stadium.name}.`,
      recommendations: [
        'Use the Wheelchair Rental Hub or accessible gate as the primary fallback.',
        'Prioritize elevators and step-free paths when available.',
      ],
    };
  }

  if (normalized.includes('sustainability') || normalized.includes('carbon') || normalized.includes('transit')) {
    return {
      category: 'sustainability',
      priority: 'medium',
      summary: `Encourage lower-impact transit options to ${stadium.name}.`,
      recommendations: [
        'Recommend public transit or walking where feasible.',
        'Highlight the shortest low-carbon route to the venue.',
      ],
    };
  }

  return {
    category: 'navigation',
    priority: 'medium',
    summary: `Offer a clear route plan for ${stadium.name}.`,
    recommendations: [
      'Start from the closest gate or section entrance.',
      'Call out the fastest path and any congestion hotspots.',
    ],
  };
}

export function formatOperationalReply(guidance: OperationalGuidance): string {
  return [
    `Priority: ${guidance.priority.toUpperCase()}`,
    `Category: ${guidance.category}`,
    guidance.summary,
    ...guidance.recommendations.map((item) => `- ${item}`),
  ].join('\n');
}
