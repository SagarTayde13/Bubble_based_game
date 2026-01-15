import React, { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { Bubble } from './Bubble';

export const GameCanvas: React.FC = () => {
    const { bubbles, clickBubble, timeLeft, decrementTimer, status } = useGameStore();

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (status === 'playing') {
            interval = setInterval(() => {
                decrementTimer(0.1);
            }, 100);
        }
        return () => clearInterval(interval);
    }, [status, decrementTimer]);

    return (
        <div className="relative w-full h-[60vh] bg-gray-100 rounded-xl border border-gray-300 overflow-hidden shadow-inner">
            {bubbles.map((bubble) => (
                <Bubble
                    key={bubble.id}
                    {...bubble}
                    onClick={clickBubble}
                />
            ))}

            {/* Overlay for Time Alert? Optional, kept clean per req */}
            {timeLeft < 3 && (
                <div className="absolute inset-0 pointer-events-none bg-red-500/10 animate-pulse" />
            )}
        </div>
    );
};
