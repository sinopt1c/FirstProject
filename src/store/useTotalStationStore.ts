import { create } from 'zustand';

interface TotalStationState {
  // View mode
  viewMode: 'thirdPerson' | 'telescope';
  setViewMode: (mode: 'thirdPerson' | 'telescope') => void;

  // Instrument rotation angles (in degrees)
  horizontalAngle: number; // Hz angle
  verticalAngle: number; // V angle
  
  // Screw adjustments (fine-tuning)
  horizontalScrewRotation: number; // Fine horizontal adjustment
  verticalScrewRotation: number; // Fine vertical adjustment
  
  // Focus
  focusLevel: number; // 0-100, affects blur in telescope view
  
  // Power state
  isPoweredOn: boolean;
  setPowerState: (on: boolean) => void;
  
  // Screen display
  screenContent: string;
  setScreenContent: (content: string) => void;
  
  // Menu state
  currentMenu: string | null;
  setCurrentMenu: (menu: string | null) => void;
  
  // Actions
  adjustHorizontalAngle: (delta: number) => void;
  adjustVerticalAngle: (delta: number) => void;
  adjustHorizontalScrew: (delta: number) => void;
  adjustVerticalScrew: (delta: number) => void;
  adjustFocus: (delta: number) => void;
}

export const useTotalStationStore = create<TotalStationState>((set) => ({
  // Initial state
  viewMode: 'thirdPerson',
  horizontalAngle: 0,
  verticalAngle: 90, // Default to horizontal
  horizontalScrewRotation: 0,
  verticalScrewRotation: 0,
  focusLevel: 50,
  isPoweredOn: false,
  screenContent: 'Press Power to start',
  currentMenu: null,
  
  // Actions
  setViewMode: (mode) => set({ viewMode: mode }),
  setPowerState: (on) => set({ 
    isPoweredOn: on,
    screenContent: on ? 'Total Station Ready' : 'Press Power to start'
  }),
  setScreenContent: (content) => set({ screenContent: content }),
  setCurrentMenu: (menu) => set({ currentMenu: menu }),
  
  adjustHorizontalAngle: (delta) => set((state) => ({
    horizontalAngle: (state.horizontalAngle + delta) % 360
  })),
  
  adjustVerticalAngle: (delta) => set((state) => ({
    verticalAngle: Math.max(0, Math.min(180, state.verticalAngle + delta))
  })),
  
  adjustHorizontalScrew: (delta) => set((state) => ({
    horizontalScrewRotation: state.horizontalScrewRotation + delta,
    horizontalAngle: (state.horizontalAngle + delta * 0.1) % 360
  })),
  
  adjustVerticalScrew: (delta) => set((state) => ({
    verticalScrewRotation: state.verticalScrewRotation + delta,
    verticalAngle: Math.max(0, Math.min(180, state.verticalAngle + delta * 0.1))
  })),
  
  adjustFocus: (delta) => set((state) => ({
    focusLevel: Math.max(0, Math.min(100, state.focusLevel + delta))
  })),
}));

