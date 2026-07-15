'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '../../lib/store';
import StadiumMap from '../../components/stadium-map';
import { 
  Compass, 
  MapPin, 
  AlertTriangle, 
  Activity, 
  ArrowRightLeft,
  Navigation
} from 'lucide-react';

interface CalculatedRoute {
  points: [number, number][];
  estimatedTime: number;
  pathDescription: string;
  warnings: string[];
  wheelchairPreferred: boolean;
}

export default function MapPage() {
  const {
    selectedStadiumId,
    stadiumZones,
    routeStartZoneId,
    routeEndZoneId,
    setRouteStartZoneId,
    setRouteEndZoneId,
    accessibility,
    setAccessibleRoutesOnly,
    simulateRealTimeCrowd
  } = useAppStore();

  const [routeInfo, setRouteInfo] = useState<CalculatedRoute | null>(null);

  const activeZones = stadiumZones.filter(z => z.stadium_id === selectedStadiumId);

  // Periodically trigger crowd density updates to simulate Supabase Realtime synchronization
  useEffect(() => {
    const timer = setInterval(() => {
      simulateRealTimeCrowd();
    }, 6000); // Update densities every 6 seconds

    return () => clearInterval(timer);
  }, [simulateRealTimeCrowd]);

  const handleRouteCalculated = (routeData: unknown) => {
    setRouteInfo(routeData as CalculatedRoute);
  };

  const handleSwap = () => {
    const temp = routeStartZoneId;
    setRouteStartZoneId(routeEndZoneId);
    setRouteEndZoneId(temp);
    setRouteInfo(null);
  };

  const handleReset = () => {
    setRouteStartZoneId('');
    setRouteEndZoneId('');
    setRouteInfo(null);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden bg-[#080C14]">
      {/* Interactive Map Area (Takes full size or left pane) */}
      <div className="flex-1 relative h-[50vh] md:h-full z-10">
        <StadiumMap onRouteCalculated={handleRouteCalculated} />
      </div>

      {/* Right Drawer Navigation controls */}
      <aside className="w-full md:w-88 border-t md:border-t-0 md:border-l border-border/80 bg-[#0F1626]/80 backdrop-blur-md flex flex-col h-[50vh] md:h-full z-20">
        <header className="p-4 border-b border-border/60 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-primary" />
            <h2 className="font-extrabold text-foreground text-sm">Smart Navigation HUD</h2>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
            <span className="text-[10px] text-muted-foreground font-semibold">Simulated Real-Time</span>
          </div>
        </header>

        {/* Route Selector Panels */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* Start and End Inputs */}
          <div className="space-y-3.5 bg-background/50 border border-border/60 p-3.5 rounded-xl relative">
            
            {/* Start Zone */}
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-extrabold text-blue-400 uppercase tracking-widest flex items-center gap-1">
                <MapPin className="h-3 w-3" /> Start Location
              </label>
              <select
                value={routeStartZoneId}
                onChange={(e) => {
                  setRouteStartZoneId(e.target.value);
                  setRouteInfo(null);
                }}
                className="w-full bg-secondary border border-border text-foreground text-xs font-medium rounded-lg p-2 focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="">-- Choose Starting Point --</option>
                {activeZones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name} ({Math.round(z.crowd_density * 100)}% crowd)
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button floating absolute */}
            <div className="absolute right-4.5 top-1/2 -translate-y-1/2 z-10">
              <button
                onClick={handleSwap}
                className="p-1.5 bg-secondary border border-border rounded-lg text-muted-foreground hover:text-primary transition-all shadow-md cursor-pointer"
                title="Swap Start & Destination"
              >
                <ArrowRightLeft className="h-4 w-4 rotate-90 md:rotate-0" />
              </button>
            </div>

            {/* End Zone */}
            <div className="flex flex-col gap-1 pr-8">
              <label className="text-[9px] font-extrabold text-primary uppercase tracking-widest flex items-center gap-1">
                🏁 Destination
              </label>
              <select
                value={routeEndZoneId}
                onChange={(e) => {
                  setRouteEndZoneId(e.target.value);
                  setRouteInfo(null);
                }}
                className="w-full bg-secondary border border-border text-foreground text-xs font-medium rounded-lg p-2 focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="">-- Choose Destination --</option>
                {activeZones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name} ({Math.round(z.crowd_density * 100)}% crowd)
                  </option>
                ))}
              </select>
            </div>

            {/* Accessibility Shortcut */}
            <div className="flex items-center justify-between border-t border-border/40 pt-2.5 mt-1">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                ♿ Step-free routes only
              </span>
              <button
                onClick={() => setAccessibleRoutesOnly(!accessibility.accessibleRoutesOnly)}
                className={`w-7 h-4.5 rounded-full transition-colors flex items-center p-0.5 ${
                  accessibility.accessibleRoutesOnly ? 'bg-primary' : 'bg-muted/40'
                }`}
              >
                <span className={`w-3.5 h-3.5 bg-foreground rounded-full transition-transform ${
                  accessibility.accessibleRoutesOnly ? 'translate-x-2.5' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>

          {/* Route results HUD */}
          {routeInfo ? (
            <div className="space-y-4">
              
              {/* ETA Badge */}
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-extrabold text-primary uppercase tracking-wider block">Estimated Walk Time</span>
                  <span className="text-2xl font-black text-foreground">{routeInfo.estimatedTime} mins</span>
                </div>
                <div className="p-2.5 bg-background/80 rounded-lg border border-border/60 flex items-center justify-center text-primary">
                  <Navigation className="h-6 w-6 animate-pulse" />
                </div>
              </div>

              {/* Warnings and Congestion Warnings */}
              {routeInfo.warnings && routeInfo.warnings.length > 0 && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-amber-400">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="text-[10px] font-extrabold uppercase tracking-wide">Congestion Warning</span>
                  </div>
                  {routeInfo.warnings.map((w: string, idx: number) => (
                    <p key={idx} className="text-xs text-muted-foreground leading-snug">
                      • {w}
                    </p>
                  ))}
                </div>
              )}

              {/* Navigation description */}
              <div className="space-y-1 bg-secondary/30 border border-border/40 p-3.5 rounded-xl">
                <span className="text-[9px] font-extrabold text-muted-foreground uppercase tracking-widest block">AI-Suggested Path</span>
                <p className="text-xs text-foreground leading-relaxed">
                  {routeInfo.pathDescription}
                </p>
              </div>

              {/* Reset Route button */}
              <button
                onClick={handleReset}
                className="w-full py-2.5 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/40 border border-border rounded-lg transition-all cursor-pointer font-semibold"
              >
                Clear Polyline Route
              </button>
            </div>
          ) : (
            <div className="h-48 border border-dashed border-border/60 rounded-xl flex flex-col items-center justify-center text-center p-6 text-xs text-muted-foreground space-y-2">
              <Activity className="h-6 w-6 text-muted-foreground/40 animate-pulse" />
              <p className="font-semibold text-foreground/80">Route Uncalculated</p>
              <p className="leading-relaxed">
                Select your starting gate/concourse and destination section above or click points on the map.
              </p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
