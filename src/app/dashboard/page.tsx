'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '../../lib/store';
import { MOCK_STADIUMS } from '../../lib/mock-db';
import { 
  ShieldAlert, 
  Users, 
  Flame, 
  CheckCircle, 
  AlertTriangle,
  RefreshCw,
  BellRing,
  Activity
} from 'lucide-react';

export default function DashboardPage() {
  const { status: authStatus } = useSession();
  const router = useRouter();

  const { 
    selectedStadiumId, 
    stadiumZones, 
    alerts, 
    simulateRealTimeCrowd,
    updateZoneDensity
  } = useAppStore();

  const currentStadium = MOCK_STADIUMS.find(s => s.id === selectedStadiumId) || MOCK_STADIUMS[0];
  const activeZones = stadiumZones.filter(z => z.stadium_id === selectedStadiumId);

  // Protected route check
  useEffect(() => {
    if (authStatus === 'unauthenticated') {
      router.push('/login');
    }
  }, [authStatus, router]);

  // Periodically update densities in dashboard to simulate Supabase Realtime metrics
  useEffect(() => {
    if (authStatus !== 'authenticated') return;
    const timer = setInterval(() => {
      simulateRealTimeCrowd();
    }, 6000);

    return () => clearInterval(timer);
  }, [simulateRealTimeCrowd, authStatus]);

  if (authStatus === 'loading') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#080C14] min-h-[50vh]">
        <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        <span className="text-sm text-muted-foreground mt-3 animate-pulse">Checking Operator Status...</span>
      </div>
    );
  }

  if (authStatus === 'unauthenticated') {
    return null; // Will redirect shortly
  }

  // Calculations for stats panels
  const totalZones = activeZones.length;
  const busyZonesCount = activeZones.filter(z => z.crowd_density > 0.8).length;
  const avgDensity = activeZones.reduce((acc, curr) => acc + curr.crowd_density, 0) / (totalZones || 1);
  const openZonesCount = activeZones.filter(z => z.status === 'open').length;

  // Sort zones by density desc to highlight hotspots
  const sortedZonesByDensity = [...activeZones].sort((a, b) => b.crowd_density - a.crowd_density);

  const handleDischargeCrowd = (zoneId: string) => {
    // Manually discharge crowd density by half (simulate redirecting fans)
    const target = activeZones.find(z => z.id === zoneId);
    if (target) {
      updateZoneDensity(zoneId, target.crowd_density / 2);
    }
  };

  return (
    <div className="flex-1 p-4 md:p-8 space-y-6 bg-[#080C14] max-w-6xl mx-auto">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/40 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold rounded-full mb-2">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Staff Operations Control Panel</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-foreground">
            {currentStadium.name} Command
          </h1>
          <p className="text-xs text-muted-foreground">
            Monitor pedestrian density levels, dispatch volunteers, and push emergency re-routing instructions.
          </p>
        </div>

        <button
          onClick={simulateRealTimeCrowd}
          className="px-4 py-2 bg-secondary hover:bg-secondary/80 border border-border text-foreground rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '4s' }} />
          <span>Simulate Feed Update</span>
        </button>
      </header>

      {/* Stats Board */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Gates & Sections */}
        <div className="bg-secondary/20 border border-border p-4 rounded-xl space-y-2">
          <div className="flex justify-between text-muted-foreground">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active Sectors</span>
            <Users className="h-4.5 w-4.5" />
          </div>
          <div className="text-2xl font-black text-foreground">{totalZones}</div>
          <div className="text-[10px] text-muted-foreground">Fully logged coordinates</div>
        </div>

        {/* Average Stadium Density */}
        <div className="bg-secondary/20 border border-border p-4 rounded-xl space-y-2">
          <div className="flex justify-between text-muted-foreground">
            <span className="text-[10px] font-bold uppercase tracking-wider">Avg Pedestrian Load</span>
            <Activity className="h-4.5 w-4.5 text-primary" />
          </div>
          <div className="text-2xl font-black text-primary">{Math.round(avgDensity * 100)}%</div>
          <div className="text-[10px] text-muted-foreground">Stochastic crowd aggregate</div>
        </div>

        {/* Hotspots Counter */}
        <div className="bg-secondary/20 border border-border p-4 rounded-xl space-y-2">
          <div className="flex justify-between text-muted-foreground">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active Hotspots</span>
            <Flame className="h-4.5 w-4.5 text-red-400" />
          </div>
          <div className={`text-2xl font-black ${busyZonesCount > 0 ? 'text-red-400' : 'text-foreground'}`}>
            {busyZonesCount}
          </div>
          <div className="text-[10px] text-muted-foreground">&gt; 80% crowd levels</div>
        </div>

        {/* Normal sectors */}
        <div className="bg-secondary/20 border border-border p-4 rounded-xl space-y-2">
          <div className="flex justify-between text-muted-foreground">
            <span className="text-[10px] font-bold uppercase tracking-wider">Sectors Open</span>
            <CheckCircle className="h-4.5 w-4.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{openZonesCount}</div>
          <div className="text-[10px] text-muted-foreground">Flowing normally</div>
        </div>
      </section>

      {/* Main Grid: Alerts & Zone Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Operations Warnings Feed */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
            <BellRing className="h-4.5 w-4.5 text-primary" />
            <span>AI Operations Alert Log</span>
          </h3>

          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="p-4 border border-dashed border-border rounded-xl text-center text-xs text-muted-foreground">
                All queues normal. No alerts pushed.
              </div>
            ) : (
              alerts.map((alert, index) => (
                <div
                  key={index}
                  className={`p-3.5 border rounded-xl space-y-1.5 transition-all text-xs ${
                    alert.includes('[Real-Time Alert]')
                      ? 'bg-red-500/10 border-red-500/30 text-red-400 animate-pulse'
                      : 'bg-secondary/30 border-border/80 text-muted-foreground'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>{alert.includes('[Real-Time Alert]') ? 'Critical Alert' : 'System Advisory'}</span>
                  </div>
                  <p className="leading-relaxed text-foreground/90 font-medium">
                    {alert.replace('[Real-Time Alert] ', '')}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Detailed Zone Table */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
            <Activity className="h-4.5 w-4.5 text-primary" />
            <span>Live Sector Traffic Feed (Sorted by density)</span>
          </h3>

          <div className="bg-[#0F1626]/60 border border-border rounded-xl overflow-hidden shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-secondary/60 border-b border-border/80 font-bold text-muted-foreground uppercase text-[9px] tracking-wider">
                    <th className="p-3.5">Zone Name</th>
                    <th className="p-3.5">Sector Type</th>
                    <th className="p-3.5 text-right">Traffic Load</th>
                    <th className="p-3.5 text-center">Status</th>
                    <th className="p-3.5 text-right">Emergency Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {sortedZonesByDensity.map((zone) => {
                    const isBusy = zone.crowd_density > 0.8;
                    const isModerate = zone.crowd_density > 0.45 && zone.crowd_density <= 0.8;
                    
                    let densityColor = 'text-emerald-400';
                    let badgeBg = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
                    if (isBusy) {
                      densityColor = 'text-red-400 font-extrabold';
                      badgeBg = 'bg-red-500/10 border-red-500/20 text-red-400';
                    } else if (isModerate) {
                      densityColor = 'text-amber-400';
                      badgeBg = 'bg-amber-500/10 border-amber-500/20 text-amber-400';
                    }

                    return (
                      <tr key={zone.id} className="hover:bg-secondary/20 transition-all font-medium">
                        <td className="p-3.5 font-bold text-foreground">{zone.name}</td>
                        <td className="p-3.5 text-muted-foreground capitalize">{zone.type}</td>
                        <td className={`p-3.5 text-right font-semibold ${densityColor}`}>
                          {Math.round(zone.crowd_density * 100)}%
                        </td>
                        <td className="p-3.5 text-center">
                          <span className={`px-2 py-0.5 border text-[9px] rounded-full uppercase font-extrabold ${badgeBg}`}>
                            {zone.status}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => handleDischargeCrowd(zone.id)}
                            disabled={zone.crowd_density < 0.25}
                            className={`px-2.5 py-1 text-[10px] rounded border transition-all ${
                              zone.crowd_density >= 0.25
                                ? 'bg-red-600/10 hover:bg-red-600 text-red-400 hover:text-white border-red-500/20 hover:border-red-500 cursor-pointer font-bold'
                                : 'bg-transparent text-muted-foreground/30 border-transparent cursor-not-allowed'
                            }`}
                          >
                            Disperse Traffic
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
