'use client';

import { useAppStore } from '../lib/store';
import Link from 'next/link';
import { 
  MessageSquare, 
  Map, 
  Leaf, 
  ShieldAlert, 
  ChevronRight,
  TrendingUp,
  Sparkles,
  Volume2
} from 'lucide-react';
import { MOCK_STADIUMS } from '../lib/mock-db';

export default function Home() {
  const { userRole, setUserRole, selectedStadiumId, setSelectedStadiumId } = useAppStore();

  const currentStadium = MOCK_STADIUMS.find(s => s.id === selectedStadiumId) || MOCK_STADIUMS[0];

  const features = [
    {
      icon: MessageSquare,
      title: 'Multilingual GenAI Chat',
      desc: 'Get real-time answers in English, Spanish, French, Arabic, and Portuguese. Voice input supported!',
      color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
    },
    {
      icon: Map,
      title: 'Smart Crowd Routing',
      desc: 'Real-time density heatmaps and AI routing with turn-by-turn directions and wheelchair accessibility preferences.',
      color: 'text-blue-400 border-blue-500/20 bg-blue-500/5'
    },
    {
      icon: Leaf,
      title: 'Sustainability Travel Helper',
      desc: 'Calculate transit carbon footprint and view eco-friendly recommendations to minimize carbon footprints.',
      color: 'text-teal-400 border-teal-500/20 bg-teal-500/5'
    },
    {
      icon: ShieldAlert,
      title: 'Operations Hub (Staff)',
      desc: 'Real-time crowd congestion warning alerts and operational guidance for volunteers and stadium managers.',
      color: 'text-amber-400 border-amber-500/20 bg-amber-500/5'
    }
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-start py-8 px-4 md:px-10 max-w-5xl mx-auto space-y-12">
      
      {/* Hero section */}
      <section className="text-center space-y-6 pt-6 md:pt-12 w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-semibold animate-pulse-emerald">
          <Sparkles className="h-3 w-3" />
          <span>GenAI Assistant Live for FIFA 2026</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none">
          Pitch<span className="text-primary text-shadow-glow">AI</span> Stadium Companion
        </h1>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Navigate gates, sections, and crowds using our Generative AI companion. Fully tailored for staff coordination and high-traffic fan assistance at the **FIFA World Cup 2026**.
        </p>

        {/* Action Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto pt-6 text-left">
          {/* Quick Config Card */}
          <div className="glass p-5 rounded-2xl border border-border flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                🎮 Experience Setup
              </h3>
              <div className="space-y-3">
                {/* Stadium select */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Active Venue</span>
                  <select
                    value={selectedStadiumId}
                    onChange={(e) => setSelectedStadiumId(e.target.value)}
                    className="w-full bg-secondary border border-border text-foreground text-sm font-semibold rounded-lg p-2.5"
                  >
                    {MOCK_STADIUMS.map((stadium) => (
                      <option key={stadium.id} value={stadium.id}>
                        {stadium.name} ({stadium.city})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Role select */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Persona Role</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setUserRole('fan')}
                      className={`py-2 px-3 text-xs font-semibold border rounded-lg transition-all ${
                        userRole === 'fan'
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-transparent text-muted-foreground hover:bg-secondary'
                      }`}
                    >
                      Fan Access
                    </button>
                    <button
                      onClick={() => setUserRole('staff')}
                      className={`py-2 px-3 text-xs font-semibold border rounded-lg transition-all ${
                        userRole === 'staff'
                          ? 'border-amber-500 bg-amber-500/10 text-amber-500'
                          : 'border-border bg-transparent text-muted-foreground hover:bg-secondary'
                      }`}
                    >
                      Staff / Command
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <Link
              href="/chat"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-extrabold rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] mt-2"
            >
              <span>Enter PitchAI Dashboard</span>
              <ChevronRight className="h-4.5 w-4.5" />
            </Link>
          </div>

          {/* Quick Stats & Map Preview Card */}
          <div className="bg-gradient-to-br from-[#121A2E] to-[#0A0F19] p-5 rounded-2xl border border-border flex flex-col justify-between">
            <div className="space-y-3.5">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                🏟️ Arena Live Feed
              </h3>
              <div className="p-3 bg-background/50 border border-border/60 rounded-xl space-y-1">
                <span className="text-[9px] font-extrabold text-muted-foreground uppercase tracking-wider">Venue Center</span>
                <p className="text-sm font-bold text-foreground">{currentStadium.name}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Capacity: {currentStadium.capacity.toLocaleString()}</span>
                  <span>•</span>
                  <span className="text-primary font-semibold">Simulated Live</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2.5 bg-secondary/30 rounded-lg border border-border/40">
                  <div className="text-lg font-extrabold text-primary">16</div>
                  <div className="text-[9px] text-muted-foreground uppercase font-bold">Host Cities</div>
                </div>
                <div className="p-2.5 bg-secondary/30 rounded-lg border border-border/40">
                  <div className="text-lg font-extrabold text-primary">104</div>
                  <div className="text-[9px] text-muted-foreground uppercase font-bold">Matches</div>
                </div>
              </div>
            </div>

            <Link
              href="/map"
              className="w-full text-center py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground border border-dashed border-border hover:border-muted rounded-xl transition-all"
            >
              View Stadium Heatmap Grid 🗺️
            </Link>
          </div>
        </div>
      </section>

      {/* Feature section */}
      <section className="space-y-6 w-full">
        <h2 className="text-2xl font-extrabold text-center text-foreground flex items-center justify-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <span>Core Interactive Modules</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex items-start gap-4 transition-all duration-200 hover:scale-[1.01] ${feat.color}`}
              >
                <div className="p-2.5 bg-background rounded-lg border border-border shrink-0 shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-foreground text-sm">{feat.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Accessibility Voice Notice */}
      <div className="w-full glass p-4 rounded-xl flex items-center justify-between gap-4 max-w-3xl border border-border/80 text-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-secondary rounded-full text-primary">
            <Volume2 className="h-4 w-4" />
          </div>
          <p className="text-muted-foreground leading-relaxed">
            <span className="font-bold text-foreground">Accessibility first:</span> Toggle screen contrast overrides, font scales, or preferences for step-free routes anytime using the left controls panel.
          </p>
        </div>
      </div>
    </div>
  );
}
