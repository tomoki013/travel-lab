import { describe, it, expect, beforeEach } from 'vitest';
import { useMapStore } from '@/lib/store/useMapStore';

describe('useMapStore', () => {
  beforeEach(() => {
    // Reset store
    useMapStore.setState({
      currentViewState: { longitude: 0, latitude: 0, zoom: 0, pitch: 0, bearing: 0 },
      activeNodeId: null,
      mapLoaded: false,
    });
  });

  it('should update view state', () => {
    const newState = { longitude: 100, latitude: 50, zoom: 5, pitch: 10, bearing: 90 };
    useMapStore.getState().setViewState(newState);
    expect(useMapStore.getState().currentViewState).toEqual(newState);
  });

  it('should update active node id', () => {
    useMapStore.getState().setActiveNodeId('node-123');
    expect(useMapStore.getState().activeNodeId).toBe('node-123');
  });

  it('should set map loaded', () => {
    useMapStore.getState().setMapLoaded(true);
    expect(useMapStore.getState().mapLoaded).toBe(true);
  });
});
