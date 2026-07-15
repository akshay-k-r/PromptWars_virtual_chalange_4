import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserRole, AppLanguage, StadiumZone, Message, AccessibilitySettings } from '../types';
import { MOCK_ZONES, MOCK_STADIUMS } from './mock-db';

interface AppState {
  // Global States
  userRole: UserRole;
  language: AppLanguage;
  selectedStadiumId: string;
  accessibility: AccessibilitySettings;
  
  // Dynamic Stadium Data
  stadiumZones: StadiumZone[];
  messages: Message[];
  alerts: string[];

  // Routing input helper states
  routeStartZoneId: string;
  routeEndZoneId: string;

  // Actions
  setUserRole: (role: UserRole) => void;
  setLanguage: (lang: AppLanguage) => void;
  setSelectedStadiumId: (id: string) => void;
  setAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  toggleHighContrast: () => void;
  setFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
  setAccessibleRoutesOnly: (enabled: boolean) => void;
  
  // Data actions
  updateZoneDensity: (zoneId: string, density: number) => void;
  addMessage: (sender: 'user' | 'assistant' | 'system', content: string) => void;
  clearChat: () => void;
  simulateRealTimeCrowd: () => void;
  setRouteStartZoneId: (id: string) => void;
  setRouteEndZoneId: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Defaults
      userRole: 'fan',
      language: 'en',
      selectedStadiumId: MOCK_STADIUMS[0].id,
      accessibility: {
        highContrast: false,
        fontSize: 'normal',
        accessibleRoutesOnly: false,
      },
      stadiumZones: MOCK_ZONES,
      messages: [],
      alerts: [
        'Alert: High crowd density detected at Verizon Gate (Gate B). Staff advised to direct incoming fans to Gate D.',
        'Tip: Concessions near Section 201 are experiencing low wait times.'
      ],
      routeStartZoneId: '',
      routeEndZoneId: '',

      // Actions
      setUserRole: (userRole) => set({ userRole }),
      setLanguage: (language) => set({ language }),
      setSelectedStadiumId: (selectedStadiumId) => set({ selectedStadiumId, routeStartZoneId: '', routeEndZoneId: '' }),
      setAccessibility: (settings) =>
        set((state) => ({
          accessibility: { ...state.accessibility, ...settings },
        })),
      toggleHighContrast: () =>
        set((state) => ({
          accessibility: {
            ...state.accessibility,
            highContrast: !state.accessibility.highContrast,
          },
        })),
      setFontSize: (fontSize) =>
        set((state) => ({
          accessibility: { ...state.accessibility, fontSize },
        })),
      setAccessibleRoutesOnly: (accessibleRoutesOnly) =>
        set((state) => ({
          accessibility: { ...state.accessibility, accessibleRoutesOnly },
        })),

      updateZoneDensity: (zoneId, density) =>
        set((state) => {
          const updatedZones = state.stadiumZones.map((zone) => {
            if (zone.id === zoneId) {
              const clamped = Math.max(0, Math.min(1, density));
              let status: 'open' | 'busy' | 'closed' = 'open';
              if (clamped > 0.8) status = 'busy';
              return {
                ...zone,
                crowd_density: clamped,
                status,
                updated_at: new Date().toISOString(),
              };
            }
            return zone;
          });
          return { stadiumZones: updatedZones };
        }),

      addMessage: (sender, content) =>
        set((state) => {
          const newMessage: Message = {
            id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
            conversation_id: 'local-conv',
            sender,
            content,
            created_at: new Date().toISOString(),
          };
          return { messages: [...state.messages, newMessage] };
        }),

      clearChat: () => set({ messages: [] }),

      setRouteStartZoneId: (routeStartZoneId) => set({ routeStartZoneId }),
      setRouteEndZoneId: (routeEndZoneId) => set({ routeEndZoneId }),

      simulateRealTimeCrowd: () =>
        set((state) => {
          // Select 2-3 random zones from the current stadium and change their density slightly
          const activeStadiumId = state.selectedStadiumId;
          const currentStadiumZones = state.stadiumZones.filter(
            (z) => z.stadium_id === activeStadiumId
          );

          if (currentStadiumZones.length === 0) return {};

          const updatedZones = state.stadiumZones.map((zone) => {
            if (zone.stadium_id === activeStadiumId && Math.random() > 0.6) {
              // Adjust crowd density by +/- 0.15
              const delta = (Math.random() - 0.5) * 0.3;
              const newDensity = Math.max(0.1, Math.min(0.98, zone.crowd_density + delta));
              let status: 'open' | 'busy' | 'closed' = 'open';
              if (newDensity > 0.8) status = 'busy';
              return {
                ...zone,
                crowd_density: parseFloat(newDensity.toFixed(2)),
                status,
                updated_at: new Date().toISOString(),
              };
            }
            return zone;
          });

          // Generate dynamic staff alerts based on high crowd density
          const newAlerts = [...state.alerts];
          const busyZones = updatedZones.filter(
            (z) => z.stadium_id === activeStadiumId && z.crowd_density > 0.82
          );

          if (busyZones.length > 0 && Math.random() > 0.5) {
            const z = busyZones[Math.floor(Math.random() * busyZones.length)];
            const alertText = `[Real-Time Alert] ${z.name} is highly congested (${Math.round(
              z.crowd_density * 100
            )}% capacity). Recommended route adjustments triggered.`;
            // Keep unique and slice to last 5 alerts
            if (!newAlerts.includes(alertText)) {
              newAlerts.unshift(alertText);
            }
          }

          return {
            stadiumZones: updatedZones,
            alerts: newAlerts.slice(0, 6),
          };
        }),
    }),
    {
      name: 'pitch-ai-storage',
      partialize: (state) => ({
        userRole: state.userRole,
        language: state.language,
        selectedStadiumId: state.selectedStadiumId,
        accessibility: state.accessibility,
        messages: state.messages,
      }),
    }
  )
);
