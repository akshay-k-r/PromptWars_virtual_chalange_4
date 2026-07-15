'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useAppStore } from '../lib/store';
import { MOCK_STADIUMS, getSimulatedRoute } from '../lib/mock-db';
import { StadiumZone } from '../types';

interface CalculatedRoute {
  points: [number, number][];
  estimatedTime: number;
  pathDescription: string;
  warnings: string[];
  wheelchairPreferred: boolean;
}

interface MapComponentProps {
  onRouteCalculated?: (route: CalculatedRoute) => void;
}

export default function MapComponent({ onRouteCalculated }: MapComponentProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const circlesRef = useRef<L.Circle[]>([]);
  const routePolylineRef = useRef<L.Polyline | null>(null);

  const { 
    selectedStadiumId, 
    stadiumZones, 
    routeStartZoneId, 
    routeEndZoneId, 
    setRouteStartZoneId, 
    setRouteEndZoneId,
    accessibility
  } = useAppStore();

  const currentStadium = MOCK_STADIUMS.find(s => s.id === selectedStadiumId) || MOCK_STADIUMS[0];
  const activeZones = stadiumZones.filter(z => z.stadium_id === selectedStadiumId);

  // Helper to map zone type to emoji
  const getZoneEmoji = (zone: StadiumZone) => {
    if (zone.type === 'gate') return '🚪';
    if (zone.type === 'section') return '🎫';
    
    const nameLower = zone.name.toLowerCase();
    if (nameLower.includes('restroom') || nameLower.includes('toilet')) return '🚽';
    if (nameLower.includes('food') || nameLower.includes('concessions')) return '🍔';
    if (nameLower.includes('medical') || nameLower.includes('first aid')) return '🏥';
    if (nameLower.includes('shop') || nameLower.includes('store')) return '🛍️';
    if (nameLower.includes('wheelchair') || nameLower.includes('ada')) return '♿';
    
    return '📍';
  };

  // Helper to determine status color based on density
  const getDensityColor = (density: number) => {
    if (density > 0.8) return '#EF4444'; // Red
    if (density > 0.45) return '#F59E0B'; // Amber
    return '#10B981'; // Emerald
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Create map instance
    const map = L.map(mapContainerRef.current, {
      center: [currentStadium.latitude, currentStadium.longitude],
      zoom: 16.5,
      zoomControl: true,
      attributionControl: false,
    });

    // Add dark theme tile layer (CartoDB Dark Matter is perfect)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 20,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [selectedStadiumId, currentStadium.latitude, currentStadium.longitude]); // Recreate map only when stadium changes

  // Update Markers, Circles and Heatmaps
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear old markers and circles
    markersRef.current.forEach(m => m.remove());
    circlesRef.current.forEach(c => c.remove());
    markersRef.current = [];
    circlesRef.current = [];

    activeZones.forEach(zone => {
      const emoji = getZoneEmoji(zone);
      const isStart = zone.id === routeStartZoneId;
      const isEnd = zone.id === routeEndZoneId;
      // Density styling
      const dColor = getDensityColor(zone.crowd_density);
      const pulseClass = zone.crowd_density > 0.8 ? 'animate-pulse' : '';

      // Create Custom HTML Div Icon
      const customIcon = L.divIcon({
        html: `
          <div class="flex items-center justify-center w-9 h-9 rounded-full border-2 shadow-[0_0_12px_rgba(0,0,0,0.4)] text-base transition-all duration-200" 
               style="border-color: ${dColor}; background-color: ${dColor}22; color: ${dColor}; ${isStart ? 'box-shadow: 0 0 15px #3b82f6;' : ''} ${isEnd ? 'box-shadow: 0 0 15px #10b981;' : ''}">
            ${isStart ? '🚩' : isEnd ? '🏁' : emoji}
          </div>
        `,
        className: `custom-marker ${pulseClass}`,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      // Add Crowd Overlay circles (Heatmap view)
      const circle = L.circle([zone.latitude, zone.longitude], {
        color: dColor,
        fillColor: dColor,
        fillOpacity: 0.18,
        radius: 35 + (zone.crowd_density * 25), // Size increases with density
        weight: 1
      }).addTo(map);
      circlesRef.current.push(circle);

      // Create Interactive Marker
      const marker = L.marker([zone.latitude, zone.longitude], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div class="p-1 font-sans text-xs bg-transparent">
            <h4 class="font-bold text-sm text-foreground mb-1">${zone.name}</h4>
            <div class="grid grid-cols-2 gap-x-2 gap-y-1 mb-2">
              <span class="text-muted-foreground">Type:</span>
              <span class="capitalize text-foreground font-semibold">${zone.type}</span>
              <span class="text-muted-foreground">Crowd Density:</span>
              <span class="font-semibold" style="color: ${dColor}">${Math.round(zone.crowd_density * 100)}%</span>
              <span class="text-muted-foreground">Status:</span>
              <span class="font-bold uppercase ${zone.status === 'busy' ? 'text-red-400' : 'text-emerald-400'}">${zone.status}</span>
            </div>
            <div class="flex gap-1">
              <button onclick="window.setStartZone('${zone.id}')" 
                      class="flex-1 px-2 py-1 text-[10px] bg-blue-600 hover:bg-blue-700 text-white rounded font-bold transition-all cursor-pointer">
                Set Start
              </button>
              <button onclick="window.setEndZone('${zone.id}')" 
                      class="flex-1 px-2 py-1 text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold transition-all cursor-pointer">
                Set Dest
              </button>
            </div>
          </div>
        `);
      markersRef.current.push(marker);
    });

    // Expose helpers globally so the HTML strings inside Leaflet popups can trigger React state
    const win = window as unknown as { setStartZone: (id: string) => void; setEndZone: (id: string) => void };
    win.setStartZone = (id: string) => {
      setRouteStartZoneId(id);
      map.closePopup();
    };
    win.setEndZone = (id: string) => {
      setRouteEndZoneId(id);
      map.closePopup();
    };

  }, [activeZones, routeStartZoneId, routeEndZoneId, selectedStadiumId, setRouteStartZoneId, setRouteEndZoneId]);

  // Update Route Polyline
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear old polyline
    if (routePolylineRef.current) {
      routePolylineRef.current.remove();
      routePolylineRef.current = null;
    }

    if (routeStartZoneId && routeEndZoneId) {
      const startZone = activeZones.find(z => z.id === routeStartZoneId);
      const endZone = activeZones.find(z => z.id === routeEndZoneId);

      if (startZone && endZone) {
        const routeData = getSimulatedRoute(
          startZone,
          endZone,
          accessibility.accessibleRoutesOnly
        );

        // Draw curved route polyline on map
        const polyline = L.polyline(routeData.points, {
          color: accessibility.accessibleRoutesOnly ? '#3B82F6' : '#10B981', // Blue for accessible, Green for normal
          weight: 4,
          opacity: 0.95,
          dashArray: accessibility.accessibleRoutesOnly ? '8, 8' : undefined,
          lineCap: 'round',
          lineJoin: 'round'
        }).addTo(map);

        routePolylineRef.current = polyline;

        // Auto zoom/pan map to fit the route
        map.fitBounds(polyline.getBounds(), { padding: [40, 40] });

        if (onRouteCalculated) {
          onRouteCalculated(routeData);
        }
      }
    }
  }, [routeStartZoneId, routeEndZoneId, accessibility.accessibleRoutesOnly, activeZones, onRouteCalculated]);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden border border-border/80">
      {/* Map Target */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[500px] z-10" />

      {/* Map Floating UI HUD */}
      <div className="absolute top-3 left-3 bg-[#0B0F19]/90 border border-border rounded-lg p-2.5 z-20 backdrop-blur-md shadow-lg max-w-xs flex flex-col gap-1.5 pointer-events-none">
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Crowd Heatmap Status</span>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="text-xs text-foreground font-medium">Low Congestion (&lt; 45%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-amber-500" />
          <span className="text-xs text-foreground font-medium">Moderate (45% - 80%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs text-foreground font-medium text-red-400 font-bold">Severe Density (&gt; 80%)</span>
        </div>
      </div>
    </div>
  );
}
