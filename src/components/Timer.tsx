import React from 'react';

interface TimerProps {
    timeLeft: number;
}

export const Timer: React.FC<TimerProps> = ({ timeLeft }) => {
    const percentage = (timeLeft / 15) * 100;

    // Color logic: Green > Yellow > Red
    let colorClass = 'bg-green-500';
    if (timeLeft < 5) colorClass = 'bg-red-500';
    else if (timeLeft < 10) colorClass = 'bg-yellow-500';

    return (
        <div className="w-full max-w-md mx-auto mb-8">
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Time Remaining</span>
                <span className="text-sm font-medium text-gray-700">{timeLeft.toFixed(1)}s</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                    className={`h-2.5 rounded-full transition-all duration-100 linear ${colorClass}`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};
