import { describe, it, expect } from 'vitest';
import { buildOperationalGuidance, formatOperationalReply } from './operations';
import { MOCK_STADIUMS, MOCK_ZONES } from '../mock-db';

describe('Operational guidance', () => {
  it('builds crowd guidance for staff questions', () => {
    const guidance = buildOperationalGuidance(
      'Draft a crowd alert for the busy gate area.',
      'staff',
      MOCK_STADIUMS[0],
      MOCK_ZONES,
    );

    expect(guidance.category).toBe('crowd');
    expect(guidance.recommendations.length).toBeGreaterThan(0);
    expect(guidance.priority).toBe('high');
  });

  it('formats accessible route guidance for fan requests', () => {
    const guidance = buildOperationalGuidance(
      'I need an accessible route to section 101.',
      'fan',
      MOCK_STADIUMS[0],
      MOCK_ZONES,
    );

    const reply = formatOperationalReply(guidance);

    expect(guidance.category).toBe('accessibility');
    expect(reply).toContain('accessible');
    expect(reply).toContain('Wheelchair');
  });
});
