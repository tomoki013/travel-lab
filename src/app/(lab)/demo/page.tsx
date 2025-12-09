'use client';

import React from 'react';
import { MapboxMap } from '@/components/map/MapboxMap';
import { ScrollyMap } from '@/components/map/ScrollyMap';
import { TripDashboard } from '@/components/viz/TripDashboard';
import { ViewState } from '@/lib/store/useMapStore';

const DEMO_STEPS = [
  {
    id: 'tokyo-tower',
    camera: {
      longitude: 139.7454,
      latitude: 35.6586,
      zoom: 15,
      pitch: 60,
      bearing: -20,
    } as ViewState,
    content: (
      <div>
        <h2 className="text-xl font-bold mb-2 text-[var(--lab-cyan)]">Tokyo Tower</h2>
        <p>Starting our journey at the iconic red tower.</p>
        <div className="mt-2 text-[var(--lab-mono)] text-xs border-t border-[var(--lab-grid)] pt-2">
          ELEVATION: 20m <br/>
          HR: 85bpm
        </div>
      </div>
    ),
  },
  {
    id: 'shibuya-crossing',
    camera: {
      longitude: 139.7006,
      latitude: 35.6591,
      zoom: 16,
      pitch: 45,
      bearing: 90,
    } as ViewState,
    content: (
      <div>
        <h2 className="text-xl font-bold mb-2 text-[var(--lab-cyan)]">Shibuya Crossing</h2>
        <p>Navigating through the scramble. Chaos engineering in practice.</p>
        <div className="mt-2 text-[var(--lab-mono)] text-xs border-t border-[var(--lab-grid)] pt-2">
          DENSITY: HIGH <br/>
          NOISE: 80dB
        </div>
      </div>
    ),
  },
  {
    id: 'skytree',
    camera: {
      longitude: 139.8107,
      latitude: 35.7101,
      zoom: 14,
      pitch: 30,
      bearing: 0,
    } as ViewState,
    content: (
      <div>
        <h2 className="text-xl font-bold mb-2 text-[var(--lab-cyan)]">Tokyo Skytree</h2>
        <p>Ending at the summit. Analyzing the skyline data.</p>
      </div>
    ),
  },
];

export default function DemoPage() {
  return (
    <main className="relative flex min-h-screen w-full bg-[var(--lab-bg)] text-[var(--lab-text-main)] overflow-hidden">
      {/* Fixed Map Background */}
      <div className="fixed inset-0 z-0">
        <MapboxMap />
        {/* Overlay Grid Effect */}
        <div className="absolute inset-0 pointer-events-none lab-grid-bg opacity-30" />
      </div>

      {/* Scrolling Content */}
      <div className="relative z-10 w-full pointer-events-none">
        <div className="pointer-events-auto">
           <ScrollyMap steps={DEMO_STEPS} />
        </div>
        <div className="h-[50vh]" /> {/* Spacer at bottom */}
      </div>

      {/* Header Overlay */}
      <header className="fixed top-0 left-0 w-full p-4 z-50 pointer-events-none flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <div className="font-lab-mono text-[var(--lab-cyan)] font-bold">
          TRAVEL_LAB // PROTOCOL_01
        </div>
      </header>
      
      {/* Dashboard Overlay (Bottom Right) */}
      <div className="fixed bottom-8 right-8 z-40 w-80 pointer-events-auto">
        <TripDashboard stats={[
          { name: 'ELEV', value: 333, unit: 'm' },
          { name: 'HR', value: 110, unit: 'bpm' },
          { name: 'COST', value: 5000, unit: 'JPY' },
          { name: 'DIST', value: 12, unit: 'km' },
        ]} />
      </div>
    </main>
  );
}
