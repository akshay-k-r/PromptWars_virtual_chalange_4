'use client';

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./map-component'), {
  ssr: false,
  loading: () => (
    <div className="h-[520px] w-full bg-[#0B0F19] rounded-xl flex items-center justify-center border border-border">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        <span className="text-sm text-muted-foreground animate-pulse">Loading Stadium Vector Map...</span>
      </div>
    </div>
  ),
});

interface StadiumMapProps {
  onRouteCalculated?: (route: unknown) => void;
}

export default function StadiumMap({ onRouteCalculated }: StadiumMapProps) {
  return <DynamicMap onRouteCalculated={onRouteCalculated} />;
}
