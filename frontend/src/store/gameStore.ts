import { create } from "zustand";

interface GameState {
  x: number;
  y: number;
  setPosition: (coords: { x: number; y: number }) => void;
}

export const useGameStore = create<GameState>((set) => ({
  x: 5,
  y: 6,
  setPosition: ({ x, y }) => set({ x, y }),
}));
