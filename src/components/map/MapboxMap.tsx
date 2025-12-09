'use client';

import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useMapStore, ViewState } from '@/lib/store/useMapStore';
import clsx from 'clsx';

// Constants
// Constants
// TOKYO removed as it's not used directly anymore

interface MarkerData {
  id: string;
  longitude: number;
  latitude: number;
  label?: string;
}

interface MapboxMapProps {
  className?: string;
  initialViewState?: Partial<ViewState>;
  interactive?: boolean;
  autoRotate?: boolean;
  markers?: MarkerData[];
  highlightedCountries?: string[]; // ISO 3166-1 alpha-3 codes (e.g., 'JPN', 'USA', 'CHE', 'ISL')
}

export const MapboxMap: React.FC<MapboxMapProps> = ({ 
  className, 
  initialViewState, 
  interactive = true,
  autoRotate = false,
  markers = [],
  highlightedCountries = []
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const { currentViewState, setMapLoaded, setViewState } = useMapStore();

  // Use store state unless initialViewState is provided (for static maps)
  const viewState = initialViewState ? { ...currentViewState, ...initialViewState } : currentViewState;

  // 1. Initialize Map
  useEffect(() => {
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (!token) {
      console.error('Mapbox token is missing. Please set NEXT_PUBLIC_MAPBOX_TOKEN in .env.local');
      return;
    }
    mapboxgl.accessToken = token;

    if (map.current || !mapContainer.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [viewState.longitude, viewState.latitude],
      zoom: viewState.zoom,
      pitch: viewState.pitch,
      bearing: viewState.bearing,
      interactive: interactive,
      attributionControl: false,
      projection: { name: 'globe' } as any 
    });

    // Space Atmosphere & Highlights
    map.current.on('style.load', () => {
      map.current?.setFog({
        'color': 'rgb(20, 20, 40)', // Brighter lower atmosphere
        'high-color': 'rgb(40, 40, 80)', // More visible upper atmosphere
        'horizon-blend': 0.4, // Thicker atmosphere for better glow
        'space-color': 'rgb(5, 5, 15)', // Deep space but not pitch black
        'star-intensity': 0.8 // More stars
      });

      // Add Country Highlight Layer
      // NOTE: Using 'country_boundaries' source layer which is common in Mapbox standard/composite sources.
      // If using a custom style, ensure this layer exists.
      if (!map.current?.getLayer('highlighted-countries')) {
        map.current?.addLayer({
          id: 'highlighted-countries',
          type: 'fill',
          source: 'composite',
          'source-layer': 'country_boundaries',
          paint: {
            'fill-color': '#00ffff', // var(--lab-cyan)
            'fill-opacity': 0.2
          },
          filter: ['in', 'iso_3166_1', ...highlightedCountries]
        }, 'country-label'); // Insert below labels
      }
    });

    // Auto Rotate Logic
    let rotateInterval: NodeJS.Timeout;
    if (autoRotate) {
      let userInteracting = false;
      const spinGlobe = () => {
        if (!map.current || userInteracting) return;
        const center = map.current.getCenter();
        center.lng -= 0.15; // Faster rotation
        map.current.easeTo({ center, duration: 100, easing: (n) => n });
      };

      // Pause on interaction
      map.current.on('mousedown', () => { userInteracting = true; });
      map.current.on('dragstart', () => { userInteracting = true; });
      map.current.on('mouseup', () => { userInteracting = false; spinGlobe(); });
      
      rotateInterval = setInterval(spinGlobe, 100);
    }

    // Markers
    markers.forEach(marker => {
        if (!map.current) return;
        const el = document.createElement('div');
        el.className = 'w-4 h-4 bg-[var(--lab-cyan)] rounded-full border-2 border-white shadow-[0_0_15px_var(--lab-cyan)] cursor-pointer hover:scale-125 transition-transform animate-[pulse_2s_infinite]';
        
        // Add a glow ring for country highlight effect
        const ring = document.createElement('div');
        ring.className = 'absolute -inset-4 rounded-full border border-[var(--lab-cyan)] opacity-20 animate-[ping_3s_infinite]';
        el.appendChild(ring);
        
        // Popup
        const popup = new mapboxgl.Popup({ offset: 25, className: 'lab-popup' }).setHTML(
            `<div class="font-lab-mono text-xs p-2">
                <div class="font-bold text-[var(--lab-cyan)]">${marker.label || 'UNKNOWN'}</div>
                <div class="text-[var(--lab-text-sub)]">LAT: ${marker.latitude.toFixed(4)}</div>
            </div>`
        );

        new mapboxgl.Marker(el)
            .setLngLat([marker.longitude, marker.latitude])
            .setPopup(popup)
            .addTo(map.current);
    });

    // Cleanup
    return () => {
      if (rotateInterval) clearInterval(rotateInterval);
      map.current?.remove();
      map.current = null;
    };
  }, []); // Only run once on mount

  // 2. Sync Map with Store / Props
  useEffect(() => {
    if (!map.current) return;

    // Static background map logic
    if (initialViewState && !interactive) return;

    const target = currentViewState;
    const current = map.current.getCenter();
    const currentZoom = map.current.getZoom();
    const currentPitch = map.current.getPitch();

    if (!target) return;

    // Calculate distance to determine if we should fly (avoid loops from small updates)
    const dist = Math.sqrt(
      Math.pow((target.longitude ?? 0) - current.lng, 2) + 
      Math.pow((target.latitude ?? 0) - current.lat, 2)
    );
    const zoomDiff = Math.abs((target.zoom ?? 1) - currentZoom);
    const pitchDiff = Math.abs((target.pitch ?? 0) - currentPitch);

    // Thresholds
    if (dist > 0.0001 || zoomDiff > 0.1 || pitchDiff > 1) {
      map.current.flyTo({
        center: [target.longitude, target.latitude],
        zoom: target.zoom,
        pitch: target.pitch,
        bearing: target.bearing,
        essential: true,
      });
    }
  }, [currentViewState, initialViewState, interactive]);

  // 3. Update Highlights
  useEffect(() => {
    if (!map.current || !map.current.getLayer('highlighted-countries')) return;
    map.current.setFilter('highlighted-countries', ['in', 'iso_3166_1', ...highlightedCountries]);
  }, [highlightedCountries]);

  return (
    <div className={clsx("relative w-full h-full", className)}>
      <div 
        ref={mapContainer} 
        className="absolute inset-0 w-full h-full rounded-none outline-none" 
        data-testid="mapbox-container"
      />
      
      {/* Overlay UI (e.g., attribution) could go here to match custom style */}
      <div className="absolute bottom-4 right-4 text-xs text-[var(--lab-mono)] opacity-50 pointer-events-none">
        lat: {currentViewState?.latitude?.toFixed(4) ?? '0.0000'} | lng: {currentViewState?.longitude?.toFixed(4) ?? '0.0000'}
      </div>
      
      {/* Loading Guard */}
      {(!viewState || typeof viewState.latitude !== 'number') && (
        <div className="absolute inset-0 z-50 bg-[var(--lab-bg)] flex items-center justify-center text-[var(--lab-cyan)]">
          INITIALIZING_MAP...
        </div>
      )}
    </div>
  );
};
