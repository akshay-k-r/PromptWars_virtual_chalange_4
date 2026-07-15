// TypeScript types for PitchAI

export type UserRole = 'fan' | 'staff' | 'volunteer';
export type AppLanguage = 'en' | 'es' | 'fr' | 'ar' | 'pt';
export type ZoneType = 'gate' | 'section' | 'concourse' | 'facility';
export type ZoneStatus = 'open' | 'busy' | 'closed';

export interface Stadium {
  id: string;
  name: string;
  city: string;
  capacity: number;
  latitude: number;
  longitude: number;
}

export interface StadiumZone {
  id: string;
  stadium_id: string;
  name: string;
  type: ZoneType;
  latitude: number;
  longitude: number;
  polygon_coordinates?: [number, number][]; // Array of lat/lng pairs
  crowd_density: number; // 0.0 to 1.0
  status: ZoneStatus;
  updated_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  created_at: string;
}

export interface Conversation {
  id: string;
  user_id: string;
  role: UserRole;
  language: AppLanguage;
  created_at: string;
}

export interface CrowdLog {
  id: string;
  zone_id: string;
  crowd_density: number;
  recorded_at: string;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  fontSize: 'normal' | 'large' | 'xlarge';
  accessibleRoutesOnly: boolean;
}

export interface TransportOption {
  mode: 'bus' | 'train' | 'rideshare' | 'walk' | 'bicycle';
  name: string;
  carbonEstimateKg: number; // Carbon footprint in kg CO2
  timeMinutes: number;
  efficiencyRating: 'high' | 'medium' | 'low';
  tips: string[];
}
