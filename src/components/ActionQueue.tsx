import React, { useEffect, useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { Action } from '../types';
import { Clock } from 'lucide-react';

const TimerDisplay: React.FC<{ targetTime: number }> = ({ targetTime }) => {
    const [timeLeft, setTimeLeft] = useState(Math.max(0, targetTime - Date.now()));

    useEffect(() => {
        const interval = setInterval(() => {
            const remaining = Math.max(0, targetTime - Date.now());
            setTimeLeft(remaining);
            if (remaining <= 0) clearInterval(interval);
        }, 1000);
        return () => clearInterval(interval);
    }, [targetTime]);

    const formatTime = (ms: number) => {
        const seconds = Math.floor((ms / 1000) % 60);
        const minutes = Math.floor((ms / (1000 * 60)) % 60);
        const hours = Math.floor((ms / (1000 * 60 * 60)));
        return `${hours}h ${minutes}m ${seconds}s`;
    };

    return <span className="font-mono text-xs text-blue-300">{formatTime(timeLeft)}</span>;
};

export const ActionQueue: React.FC = () => {
    const { pendingActions } = useGameStore();

    if (pendingActions.length === 0) {
        return (
            <div className="p-6 bg-slate-900 text-white rounded-xl shadow-lg">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Clock size={20} /> Action Queue
                </h2>
                <p className="text-slate-500 italic">No pending operations.</p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-slate-900 text-white rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Clock size={20} /> Action Queue
            </h2>
            <div className="space-y-3">
                {pendingActions.map((action) => (
                    <div key={action.id} className="bg-slate-800 p-3 rounded border border-slate-700 flex justify-between items-center">
                        <div>
                            <p className="font-bold text-sm">{action.type}</p>
                            <p className="text-xs text-slate-400">Target: Sector ???</p>
                        </div>
                        <div className="text-right">
                            <TimerDisplay targetTime={action.startTime + action.duration} />
                            <p className="text-xs text-slate-500">ETA</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
