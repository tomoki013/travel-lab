import { create } from 'zustand';

export interface ViewState {
  longitude: number;
  latitude: number;
  zoom: number;
  pitch: number;
  bearing: number;
}

interface MapStore {
  currentViewState: ViewState;
  activeNodeId: string | null;
  mapLoaded: boolean;
  
  // Actions
  setViewState: (viewState: ViewState) => void;
  setActiveNodeId: (id: string | null) => void;
  setMapLoaded: (loaded: boolean) => void;
  flyTo: (viewState: ViewState, duration?: number) => void; // Trigger for Map Component
}

const INITIAL_VIEW_STATE: ViewState = {
  longitude: 139.6917, // Tokyo
  latitude: 35.6895,
  zoom: 10,
  pitch: 0,
  bearing: 0,
};

export const useMapStore = create<MapStore>((set) => ({
  currentViewState: INITIAL_VIEW_STATE,
  activeNodeId: null,
  mapLoaded: false,

  setViewState: (viewState) => set({ currentViewState: viewState }),
  setActiveNodeId: (id) => set({ activeNodeId: id }),
  setMapLoaded: (loaded) => set({ mapLoaded: loaded }),
  flyTo: (viewState) => set({ currentViewState: viewState }), // In a real app this might trigger an effect or separate state
}));
