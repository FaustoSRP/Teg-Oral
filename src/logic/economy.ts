import { ActionType, EconomyConfig } from '../types';

export const ECONOMY_CONFIG: EconomyConfig = {
    baseIncomePerTerritory: 100,
    incomePerInvestment: 200,
    costs: {
        MOVE: 50,
        RECRUIT: 150,
        DEVELOP: 500, // Infrastructure cost
        ATTACK: 100, // Logistics cost
        INVEST: 1000,
    }
};

export const ACTION_DURATIONS: Record<ActionType, number> = {
    MOVE: 12 * 60 * 60 * 1000, // 12 hours
    ATTACK: 12 * 60 * 60 * 1000, // 12 hours
    RECRUIT: 2 * 60 * 60 * 1000, // 2 hours
    DEVELOP: 24 * 60 * 60 * 1000, // 24 hours
    INVEST: 0, // Instant
};

// For testing purposes, we can override durations
// export const DEBUG_DURATIONS = ...

export function calculateIncome(territories: number, investments: number, envScore: number): number {
    const base = (territories * ECONOMY_CONFIG.baseIncomePerTerritory) +
        (investments * ECONOMY_CONFIG.incomePerInvestment);

    // Environment Factor:
    // 100-80: 1.0x (Normal)
    // 79-50: 0.9x (Pollution affects efficiency)
    // <50: 0.7x (Crisis)

    let multiplier = 1.0;
    if (envScore < 50) multiplier = 0.7;
    else if (envScore < 80) multiplier = 0.9;

    return Math.floor(base * multiplier);
}

export function getActionCost(type: ActionType): number {
    return ECONOMY_CONFIG.costs[type];
}
