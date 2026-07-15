# PitchAI — FIFA World Cup 2026 AI Companion

PitchAI is a Progressive Web App (PWA) designed to serve as a GenAI-powered digital co-pilot for fans, stadium operations, and volunteers during the **FIFA World Cup 2026** at MetLife Stadium and AT&T Stadium. 

Built with Next.js 15, TypeScript, Tailwind CSS, Vercel AI SDK, Supabase, and Leaflet.js, PitchAI offers smart navigation, real-time crowd heatmap overlays, staff coordination alerts, and transit carbon calculators.

---

## 🌟 Core Features

1. **Multilingual GenAI Chatbot**:
   - Streaming text responses powered by Gemini.
   - Dual-Mode prompt layouts (Fan vs. Staff/Volunteer).
   - Voice-to-Text inputs using browser Speech Recognition.
   - Built-in support for English, Spanish, French, Arabic, and Portuguese.
2. **Interactive Stadium Vector Map**:
   - Custom Leaflet-based interactive coordinates.
   - Live crowd congestion heatmaps (green/low, yellow/moderate, red/pulsing hotspot).
   - Dynamic AI route overlays with walking durations and step-free preferences.
3. **Operations Command Dashboard**:
   - High-density alert feeds and volunteer routing trackers.
   - Live sector disperse controllers.
4. **Transit & Sustainability Calculator**:
   - Travel distance carbon calculator comparing transit methods (NJ Transit, buses, walks, bikes).
   - Direct travel sustainability recommendations.
5. **Accessibility-First HUD**:
   - High-contrast toggle overlays.
   - Font scale controls (normal, large, extra large).
   - Persistent wheelchair routing defaults.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router, Server Actions, Client Components)
- **Styling**: Tailwind CSS, sports-dark aesthetic
- **State Management**: Zustand (client states and persistent caches)
- **AI Engine**: Vercel AI SDK (`ai`) with Gemini (`@ai-sdk/google`)
- **Maps**: Leaflet.js (Client-side dynamic render)
- **PWA**: Native manifest, custom background caching service worker

---

## 🚀 Local Setup

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v18+ recommended) and `npm` installed.

### 2. Installation

Clone the repository and install dependencies:
```bash
npm install
```

### 3. Configure Secrets

Create a `.env.local` file in the root of the project:
```bash
# Copy from template
cp .env.example .env.local
```

Open `.env.local` and add your keys:
```env
# Gemini API Key (Required for AI responses)
# Get a key from Google AI Studio: https://aistudio.google.com/
GEMINI_API_KEY=AIzaSy...

# Supabase (Optional: Empty values default to local mock storage fallback)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
SUPABASE_SERVICE_ROLE_KEY=ey...

# NextAuth Secrets
NEXTAUTH_SECRET=pitch_ai_secret_123_development_mode
NEXTAUTH_URL=http://localhost:3000
```

### 4. Running the App

Start the Next.js local development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 💾 Database Schema Setup (Supabase)

If you configure Supabase credentials, execute the following SQL steps inside the **Supabase SQL Editor**:

1. Paste and run the contents of [schema.sql](file:///c:/Users/aksha/Projects/PromptWars_virtual_chalange_4/supabase/schema.sql) to create the tables, indexes, and enable Realtime sync.
2. Paste and run [seed.sql](file:///c:/Users/aksha/Projects/PromptWars_virtual_chalange_4/supabase/seed.sql) to seed MetLife and AT&T Stadium gates, sections, medical units, and concessions.

*Note: If no Supabase environment keys are provided, PitchAI automatically initiates its built-in client-side mock database using localStorage. The application remains fully functional with live crowd updates and chat logs!*

---

## 🌐 Deploy to Vercel (Free Hobby Tier)

The prototype is fully configured for zero-cost deployment on Vercel:

1. Push this codebase to your own GitHub repository.
2. Go to the [Vercel Dashboard](https://vercel.com) and click **Add New Project**.
3. Import your PitchAI repository.
4. Expand **Environment Variables** and add:
   - `GEMINI_API_KEY` (Your Google AI Studio API key)
   - `NEXTAUTH_SECRET` (A random 32-character string)
   - `NEXT_PUBLIC_SUPABASE_URL` (Optional)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Optional)
5. Click **Deploy**. Vercel will build and serve your progressive web app on a secure `https` URL.
