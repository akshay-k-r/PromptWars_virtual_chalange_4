import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from './store';
import { MOCK_STADIUMS, MOCK_ZONES, getSimulatedRoute, getTransportOptions } from './mock-db';

describe('PitchAI Zustand State Store & Actions', () => {
  beforeEach(() => {
    // Reset Zustand store state before each test
    const store = useAppStore.getState();
    store.setUserRole('fan');
    store.setLanguage('en');
    store.setSelectedStadiumId(MOCK_STADIUMS[0].id);
    store.clearChat();
    store.setAccessibility({
      highContrast: false,
      fontSize: 'normal',
      accessibleRoutesOnly: false,
    });
  });

  it('should initialize with default states', () => {
    const state = useAppStore.getState();
    expect(state.userRole).toBe('fan');
    expect(state.language).toBe('en');
    expect(state.selectedStadiumId).toBe(MOCK_STADIUMS[0].id);
    expect(state.messages).toEqual([]);
    expect(state.accessibility.highContrast).toBe(false);
    expect(state.accessibility.fontSize).toBe('normal');
  });

  it('should handle role switches correctly', () => {
    const store = useAppStore.getState();
    store.setUserRole('staff');
    expect(useAppStore.getState().userRole).toBe('staff');

    store.setUserRole('volunteer');
    expect(useAppStore.getState().userRole).toBe('volunteer');
  });

  it('should handle language preferences correctly', () => {
    const store = useAppStore.getState();
    store.setLanguage('es');
    expect(useAppStore.getState().language).toBe('es');

    store.setLanguage('fr');
    expect(useAppStore.getState().language).toBe('fr');
  });

  it('should handle accessibility adjustments correctly', () => {
    const store = useAppStore.getState();
    
    store.toggleHighContrast();
    expect(useAppStore.getState().accessibility.highContrast).toBe(true);

    store.setFontSize('xlarge');
    expect(useAppStore.getState().accessibility.fontSize).toBe('xlarge');

    store.setAccessibleRoutesOnly(true);
    expect(useAppStore.getState().accessibility.accessibleRoutesOnly).toBe(true);
  });

  it('should store and clear chat history successfully', () => {
    const store = useAppStore.getState();
    store.addMessage('user', 'How do I get to Verizon Gate?');
    store.addMessage('assistant', 'Head towards the North concourse corridor.');

    const messages = useAppStore.getState().messages;
    expect(messages.length).toBe(2);
    expect(messages[0].sender).toBe('user');
    expect(messages[0].content).toBe('How do I get to Verizon Gate?');
    expect(messages[1].sender).toBe('assistant');

    store.clearChat();
    expect(useAppStore.getState().messages.length).toBe(0);
  });

  it('should run stochastic crowd density simulation', () => {
    const store = useAppStore.getState();
    
    // Trigger simulation multiple times to guarantee change
    for (let i = 0; i < 5; i++) {
      store.simulateRealTimeCrowd();
    }
    
    const updatedDensity = useAppStore.getState().stadiumZones[0].crowd_density;
    // Values are random, but we verify they are clamped between 0 and 1
    expect(updatedDensity).toBeGreaterThanOrEqual(0);
    expect(updatedDensity).toBeLessThanOrEqual(1);
  });
});

describe('PitchAI Mock Database Utilities', () => {
  it('should calculate simulated routing details between zones', () => {
    const startZone = MOCK_ZONES[0]; // MetLife Gate A
    const endZone = MOCK_ZONES[4]; // MetLife Section 101

    const normalRoute = getSimulatedRoute(startZone, endZone, false);
    expect(normalRoute.estimatedTime).toBeGreaterThanOrEqual(3);
    expect(normalRoute.points.length).toBe(3);
    expect(normalRoute.wheelchairPreferred).toBe(false);

    const wheelchairRoute = getSimulatedRoute(startZone, endZone, true);
    expect(wheelchairRoute.wheelchairPreferred).toBe(true);
    expect(wheelchairRoute.pathDescription).toContain('accessible elevator');
  });

  it('should retrieve carbon transport options per stadium', () => {
    const metlifeOptions = getTransportOptions(MOCK_STADIUMS[0].id); // MetLife
    expect(metlifeOptions.length).toBeGreaterThanOrEqual(3);
    expect(metlifeOptions[0].mode).toBe('train');
    expect(metlifeOptions[0].carbonEstimateKg).toBeLessThan(2.0); // Trains are green

    const attOptions = getTransportOptions(MOCK_STADIUMS[1].id); // AT&T
    expect(attOptions.length).toBeGreaterThanOrEqual(2);
    expect(attOptions[0].mode).toBe('bus');
  });
});
