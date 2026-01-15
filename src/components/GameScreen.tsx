import React, { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { Timer } from './Timer';
import { GameCanvas } from './GameCanvas';
import { ResultScreen } from './ResultScreen';

export const GameScreen: React.FC = () => {
    const { status, level, timeLeft, startGame } = useGameStore();

    if (status === 'finished') {
        return <ResultScreen />;
    }

    if (status === 'idle') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
                <h1 className="text-4xl font-bold text-gray-800">Cognitive Assessment</h1>
                <p className="text-gray-600 max-w-md text-center">
                    You will be presented with 25 questions. Each question has 3 bubbles.
                    Click them in <b>ascending order</b> (LOW to HIGH).
                    You have <b>15 seconds</b> per question.
                    <br /><br />
                    Difficulty will increase as you progress.
                </p>
                <button
                    onClick={startGame}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                    Start Assessment
                </button>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-700">Question {level}/25</h2>
                <div className="text-sm font-medium text-gray-500">
                    {/* Keeping it minimal */}
                </div>
            </div>

            <Timer timeLeft={timeLeft} />

            <GameCanvas />

            {/* 
      <div className="mt-8 text-center text-gray-400 text-sm">
        Select bubbles in ascending order (Lowest → Highest)
      </div> 
      */}
        </div>
    );
};
