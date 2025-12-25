export type ActionType = 'MOVE' | 'RECRUIT' | 'DEVELOP' | 'ATTACK' | 'INVEST';

export interface Action {
    id: string;
    type: ActionType;
    startTime: number;
    duration: number; // in ms
    content: string; // Description or payload
    cost: number;
}

export interface GameState {
    money: number;
    environmentScore: number; // 0-100
    territories: number;
    investments: number; // Level of economic development
    pendingActions: Action[];
}

export interface EconomyConfig {
    baseIncomePerTerritory: number;
    incomePerInvestment: number;
    costs: Record<ActionType, number>;
}
