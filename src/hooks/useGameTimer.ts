import { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { Action } from '../types';

export function useGameTimer() {
    const { pendingActions, removeAction, addInvestment, setTerritories, money, addMoney } = useGameStore();

    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();

            pendingActions.forEach((action) => {
                if (now >= action.startTime + action.duration) {
                    handleActionCompletion(action);
                }
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [pendingActions, money]);

    const handleActionCompletion = (action: Action) => {
        console.log(`Action completed: ${action.type}`);

        // Apply effects based on action type
        switch (action.type) {
            case 'INVEST':
                addInvestment();
                break;
            case 'ATTACK':
                // Logic for attack result would go here. 
                // For now, let's just say successful attacks grant a territory?
                // Or maybe just log it.
                // chance of success?
                if (Math.random() > 0.3) {
                    setTerritories(useGameStore.getState().territories + 1);
                }
                break;
            case 'DEVELOP':
                // Maybe improve environment?
                // Or infrastructure?
                break;
            case 'RECRUIT':
                // Add units logic (not in store yet, but placeholder)
                break;
        }

        removeAction(action.id);
    };
}
