-- Database schema for PitchAI - FIFA World Cup 2026 Companion

-- 1. Stadiums Table
CREATE TABLE IF NOT EXISTS stadiums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Stadium Zones Table (Gates, Sections, Concourse, Facilities)
CREATE TABLE IF NOT EXISTS stadium_zones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stadium_id UUID REFERENCES stadiums(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL, -- e.g., "Gate A", "Section 101", "Restrooms South"
  type TEXT NOT NULL CHECK (type IN ('gate', 'section', 'concourse', 'facility')),
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  polygon_coordinates JSONB, -- Optional geo-json polygon array of points
  crowd_density DOUBLE PRECISION DEFAULT 0.0 CHECK (crowd_density >= 0.0 AND crowd_density <= 1.0),
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'busy', 'closed')),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT unique_stadium_zone UNIQUE (stadium_id, name)
);

-- Indexing for geo queries and lookups
CREATE INDEX IF NOT EXISTS idx_stadium_zones_type ON stadium_zones(type);
CREATE INDEX IF NOT EXISTS idx_stadium_zones_status ON stadium_zones(status);

-- 3. Conversations Table
CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL, -- Ties to user authentication session
  role TEXT NOT NULL DEFAULT 'fan' CHECK (role IN ('fan', 'staff', 'volunteer')),
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'es', 'fr', 'ar', 'pt')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Messages Table
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE NOT NULL,
  sender TEXT NOT NULL CHECK (sender IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id);

-- 5. Crowd Density Logs (History of crowd data for analytics / staff dashboard updates)
CREATE TABLE IF NOT EXISTS crowd_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  zone_id UUID REFERENCES stadium_zones(id) ON DELETE CASCADE NOT NULL,
  crowd_density DOUBLE PRECISION NOT NULL CHECK (crowd_density >= 0.0 AND crowd_density <= 1.0),
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_crowd_logs_zone ON crowd_logs(zone_id);

-- Enable Supabase Realtime for tables to simulate live crowd updates and sync chat messages
BEGIN;
  -- Drop publication if exists or safely create it
  -- Supabase projects have a publication named 'supabase_realtime' by default.
  -- We alter it to add our tables.
  ALTER PUBLICATION supabase_realtime ADD TABLE stadium_zones;
  ALTER PUBLICATION supabase_realtime ADD TABLE crowd_logs;
  ALTER PUBLICATION supabase_realtime ADD TABLE messages;
EXCEPTION
  WHEN OTHERS THEN
    -- If run in non-Supabase environments, do nothing
END;
/
