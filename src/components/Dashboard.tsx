import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { calculateIncome, getActionCost, ACTION_DURATIONS } from '../logic/economy';
import { Coins, Trees, Map, TrendingUp, ShieldAlert } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const { money, environmentScore, territories, investments, addAction, addMoney, modifyEnvironment } = useGameStore();

    const income = calculateIncome(territories, investments, environmentScore);

    const handleAction = (type: 'INVEST' | 'RECRUIT' | 'DEVELOP' | 'ATTACK') => {
        const cost = getActionCost(type);
        if (money >= cost) {
            addMoney(-cost);

            // Side effects for immediate costs/env impact
            if (type === 'DEVELOP') modifyEnvironment(-10); // Development hurts environment
            if (type === 'INVEST') modifyEnvironment(-2);

            addAction({
                id: crypto.randomUUID(),
                type,
                startTime: Date.now(),
                duration: ACTION_DURATIONS[type], // real duration
                // For testing, user might want faster:
                // duration: 10000, 
                content: `Executing ${type}...`,
                cost
            });
        } else {
            alert("Not enough money!");
        }
    };

    return (
        <div className="p-6 bg-slate-900 text-white rounded-xl shadow-lg space-y-6">
            <h2 className="text-2xl font-bold mb-4">Command Center</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-800 p-4 rounded-lg flex items-center gap-3">
                    <Coins className="text-yellow-400" />
                    <div>
                        <p className="text-sm text-slate-400">Treasury</p>
                        <p className="text-xl font-bold">${money}</p>
                    </div>
                </div>

                <div className="bg-slate-800 p-4 rounded-lg flex items-center gap-3">
                    <Trees className={`transition-colors ${environmentScore < 50 ? 'text-red-500' : 'text-green-400'}`} />
                    <div>
                        <p className="text-sm text-slate-400">Environment</p>
                        <p className="text-xl font-bold">{environmentScore}%</p>
                    </div>
                </div>

                <div className="bg-slate-800 p-4 rounded-lg flex items-center gap-3">
                    <Map className="text-blue-400" />
                    <div>
                        <p className="text-sm text-slate-400">Territories</p>
                        <p className="text-xl font-bold">{territories}</p>
                    </div>
                </div>

                <div className="bg-slate-800 p-4 rounded-lg flex items-center gap-3">
                    <TrendingUp className="text-purple-400" />
                    <div>
                        <p className="text-sm text-slate-400">Projected Income</p>
                        <p className="text-xl font-bold text-green-400">+${income}/cycle</p>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-4 mt-6">
                <button
                    onClick={() => handleAction('INVEST')}
                    className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors disabled:opacity-50"
                    disabled={money < getActionCost('INVEST')}
                >
                    <span className="font-bold">Invest</span>
                    <span className="text-xs opacity-75">${getActionCost('INVEST')}</span>
                </button>

                <button
                    onClick={() => handleAction('RECRUIT')}
                    className="bg-green-600 hover:bg-green-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors disabled:opacity-50"
                    disabled={money < getActionCost('RECRUIT')}
                >
                    <span className="font-bold">Recruit Troops</span>
                    <span className="text-xs opacity-75">${getActionCost('RECRUIT')}</span>
                </button>

                <button
                    onClick={() => handleAction('DEVELOP')}
                    className="bg-amber-600 hover:bg-amber-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors disabled:opacity-50"
                    disabled={money < getActionCost('DEVELOP')}
                >
                    <span className="font-bold">Develop</span>
                    <span className="text-xs opacity-75">${getActionCost('DEVELOP')} (-10 Env)</span>
                </button>

                <button
                    onClick={() => handleAction('ATTACK')}
                    className="bg-red-600 hover:bg-red-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors disabled:opacity-50"
                    disabled={money < getActionCost('ATTACK')}
                >
                    <div className="flex items-center gap-2">
                        <ShieldAlert size={16} />
                        <span className="font-bold">Launch Attack</span>
                    </div>
                    <span className="text-xs opacity-75">${getActionCost('ATTACK')} (12h)</span>
                </button>

                {/* Debug Button to simulate income cycle */}
                <button
                    onClick={() => addMoney(income)}
                    className="col-span-2 bg-slate-700 hover:bg-slate-600 p-2 rounded border border-slate-600 text-sm"
                >
                    [DEBUG] Skip to Payday
                </button>
            </div>
        </div>
    );
};
