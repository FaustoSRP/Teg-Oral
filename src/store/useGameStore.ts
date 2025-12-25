import { create } from 'zustand';
import { GameState, Action } from '../types';

interface GameStore extends GameState {
    addMoney: (amount: number) => void;
    // Use negative amount to reduce environment
    modifyEnvironment: (amount: number) => void;
    setTerritories: (count: number) => void;
    addInvestment: () => void;

    // Action Queue
    addAction: (action: Action) => void;
    removeAction: (id: string) => void;
}

export const useGameStore = create<GameStore>((set) => ({
    money: 1000, // Initial funds
    environmentScore: 100, // Initial environment health
    territories: 5,
    investments: 0,
    pendingActions: [],

    addMoney: (amount) => set((state) => ({ money: state.money + amount })),

    modifyEnvironment: (amount) => set((state) => ({
        environmentScore: Math.min(Math.max(state.environmentScore + amount, 0), 100)
    })),

    setTerritories: (count) => set({ territories: count }),
    addInvestment: () => set((state) => ({ investments: state.investments + 1 })),

    addAction: (action) => set((state) => ({ pendingActions: [...state.pendingActions, action] })),

    removeAction: (id) => set((state) => ({
        pendingActions: state.pendingActions.filter(a => a.id !== id)
    })),
}));
