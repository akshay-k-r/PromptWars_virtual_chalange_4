'use client';

import { useState } from 'react';
import { useAppStore } from '../../lib/store';
import { MOCK_STADIUMS, getTransportOptions } from '../../lib/mock-db';
import { 
  Leaf, 
  Bus, 
  Train, 
  Car, 
  Bike, 
  Navigation,
  Globe,
  Award,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

export default function SustainabilityPage() {
  const { selectedStadiumId } = useAppStore();
  const [distanceMiles, setDistanceMiles] = useState<number>(15);

  const currentStadium = MOCK_STADIUMS.find(s => s.id === selectedStadiumId) || MOCK_STADIUMS[0];
  const transportOptions = getTransportOptions(selectedStadiumId);

  // Helper to map mode to icon
  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'train': return Train;
      case 'bus': return Bus;
      case 'rideshare': return Car;
      case 'bicycle': return Bike;
      case 'walk': return Navigation;
      default: return Globe;
    }
  };

  // Helper to get color theme for mode
  const getModeColor = (mode: string) => {
    switch (mode) {
      case 'walk':
      case 'bicycle':
        return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
      case 'train':
      case 'bus':
        return 'text-blue-400 border-blue-500/20 bg-blue-500/5';
      default:
        return 'text-red-400 border-red-500/20 bg-red-500/5';
    }
  };

  // Calculate carbon footprints for standard travel distance
  // Co2 emission constants in kg CO2 per mile per passenger:
  // Single Occupancy Vehicle (Gas): 0.38
  // Rideshare: 0.22
  // Bus: 0.09
  // Train: 0.05
  // Walk/Bike: 0.00
  const calculationModes = [
    { mode: 'Drive Solo (Avg Car)', factor: 0.38, icon: Car },
    { mode: 'Rideshare (Carpool)', factor: 0.18, icon: Car },
    { mode: 'Transit Bus', factor: 0.09, icon: Bus },
    { mode: 'Commuter Train', factor: 0.05, icon: Train },
    { mode: 'Walking / Cycling', factor: 0.00, icon: Bike }
  ];

  return (
    <div className="flex-1 p-4 md:p-8 space-y-8 bg-[#080C14] max-w-5xl mx-auto">
      {/* Header */}
      <header className="border-b border-border/40 pb-5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full mb-2 animate-pulse-emerald">
          <Leaf className="h-3.5 w-3.5" />
          <span>Eco-Transport Hub</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-foreground">
          Sustainable Transit for {currentStadium.name}
        </h1>
        <p className="text-xs text-muted-foreground">
          Check matchday transit routes, calculate your travel footprint, and unlock carbon offsets during the FIFA World Cup 2026.
        </p>
      </header>

      {/* Interactive Carbon Calculator Widget */}
      <section className="glass p-5 rounded-2xl border border-border space-y-5">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            🧮 Personalized Carbon Footprint Calculator
          </h3>
          <p className="text-xs text-muted-foreground">
            Adjust the distance slider to compare carbon emissions (kg CO2) across different commuter choices.
          </p>
        </div>

        {/* Slider Input */}
        <div className="flex flex-col sm:flex-row items-center gap-4 bg-background/50 border border-border/40 p-4 rounded-xl">
          <div className="flex-1 w-full space-y-1">
            <div className="flex justify-between text-xs font-semibold text-muted-foreground">
              <span>One-Way Distance</span>
              <span className="text-primary font-bold">{distanceMiles} Miles</span>
            </div>
            <input
              type="range"
              min={2}
              max={80}
              value={distanceMiles}
              onChange={(e) => setDistanceMiles(parseInt(e.target.value))}
              className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
          <div className="bg-primary/10 border border-primary/20 p-3 rounded-lg text-center shrink-0">
            <span className="text-[9px] font-extrabold text-primary uppercase block">Solo Car Footprint</span>
            <span className="text-lg font-black text-foreground">{(distanceMiles * 0.38).toFixed(1)} kg CO₂</span>
          </div>
        </div>

        {/* Visual Comparison bars */}
        <div className="space-y-3">
          {calculationModes.map((calc, idx) => {
            const co2 = parseFloat((distanceMiles * calc.factor).toFixed(2));
            // Max co2 for 80 miles is 80 * 0.38 = 30.4. Use percentage for width.
            const maxVal = distanceMiles * 0.38 || 1;
            const barWidthPercent = Math.max(2, (co2 / maxVal) * 100);
            
            let color = 'bg-primary';
            if (calc.factor > 0.2) color = 'bg-red-500';
            else if (calc.factor > 0.08) color = 'bg-amber-500';

            const CalcIcon = calc.icon;

            return (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex justify-between items-center text-muted-foreground font-semibold">
                  <span className="flex items-center gap-1.5 text-foreground">
                    <CalcIcon className="h-3.5 w-3.5 text-muted-foreground" />
                    {calc.mode}
                  </span>
                  <span>{co2.toFixed(1)} kg CO₂</span>
                </div>
                <div className="w-full bg-secondary/60 h-2 rounded-full overflow-hidden border border-border/20">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${color}`} 
                    style={{ width: `${barWidthPercent}%` }} 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Transit Options Grid */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
          <Award className="h-4.5 w-4.5 text-primary" />
          <span>Matchday Transit Routes & Carbon Ratings</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {transportOptions.map((opt, idx) => {
            const Icon = getModeIcon(opt.mode);
            const colorClass = getModeColor(opt.mode);

            return (
              <div 
                key={idx} 
                className={`p-4 rounded-xl border flex flex-col justify-between space-y-4 transition-all duration-200 hover:scale-[1.01] ${colorClass}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-background rounded-lg border border-border shrink-0 text-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{opt.name}</h4>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>ETA: {opt.timeMinutes} mins</span>
                        <span>•</span>
                        <span>Footprint: {opt.carbonEstimateKg} kg CO₂</span>
                      </div>
                    </div>
                  </div>
                  
                  <span className={`px-2 py-0.5 border text-[9px] rounded uppercase font-extrabold shrink-0 ${
                    opt.efficiencyRating === 'high'
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                      : opt.efficiencyRating === 'medium'
                      ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                      : 'bg-red-500/10 border-red-500/20 text-red-400'
                  }`}>
                    {opt.efficiencyRating} Eco Rating
                  </span>
                </div>

                <div className="bg-background/40 border border-border/30 p-3 rounded-lg text-xs space-y-1">
                  <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block">Transit Tip</span>
                  {opt.tips.map((tip, tIdx) => (
                    <p key={tIdx} className="text-muted-foreground leading-normal">
                      • {tip}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sustainable Stadium Pledge Info */}
      <div className="glass p-5 rounded-xl border border-border flex items-center justify-between gap-6 text-xs">
        <div className="space-y-1">
          <h4 className="font-bold text-foreground flex items-center gap-1.5">
            🌳 Green Goal Offset Program
          </h4>
          <p className="text-muted-foreground leading-relaxed">
            By taking public transit or active transit (walking/biking) to {currentStadium.name}, you are helping FIFA achieve carbon neutrality. Log your journey in our AI companion Chat to earn green fan tokens and stadium food coupon upgrades!
          </p>
        </div>
      </div>
    </div>
  );
}
