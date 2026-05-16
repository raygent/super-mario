'use client';

import { create } from 'zustand';

export type GameState = 'playing' | 'gameover' | 'win' | 'paused';

interface GameStore {
  score: number;
  lives: number;
  level: number;
  gameState: GameState;
  collectedCoins: Set<string>;
  defeatedGoombas: Set<string>;
  addScore: (amount: number) => void;
  loseLife: () => void;
  collectCoin: (id: string) => void;
  defeatGoomba: (id: string) => void;
  setGameState: (state: GameState) => void;
  restart: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  score: 0,
  lives: 3,
  level: 1,
  gameState: 'playing',
  collectedCoins: new Set(),
  defeatedGoombas: new Set(),

  addScore: (amount) => set((s) => ({ score: s.score + amount })),

  loseLife: () => {
    const lives = get().lives - 1;
    if (lives <= 0) {
      set({ lives: 0, gameState: 'gameover' });
    } else {
      set({ lives });
    }
  },

  collectCoin: (id) => {
    const collected = new Set(get().collectedCoins);
    if (!collected.has(id)) {
      collected.add(id);
      set({ collectedCoins: collected, score: get().score + 100 });
    }
  },

  defeatGoomba: (id) => {
    const defeated = new Set(get().defeatedGoombas);
    if (!defeated.has(id)) {
      defeated.add(id);
      set({ defeatedGoombas: defeated, score: get().score + 200 });
    }
  },

  setGameState: (gameState) => set({ gameState }),

  restart: () =>
    set({
      score: 0,
      lives: 3,
      level: 1,
      gameState: 'playing',
      collectedCoins: new Set(),
      defeatedGoombas: new Set(),
    }),
}));
