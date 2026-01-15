import React from 'react';
import { useGameStore } from '../store/useGameStore';

export const ResultScreen: React.FC = () => {
    const { analytics, startGame } = useGameStore();

    const totalTime = analytics.totalTime;
    // Note: we haven't tracked totalTime accumulation in store yet perfectly, 
    // but we have totalQuestions and correctAnswers.

    const score = analytics.correctAnswers;
    const attempts = analytics.totalQuestions;
    const accuracy = attempts > 0 ? ((score / attempts) * 100).toFixed(1) : '0';

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
            <h1 className="text-4xl font-bold text-gray-800">Assessment Complete</h1>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 w-full max-w-md">
                <div className="space-y-4">
                    <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-600">Total Questions</span>
                        <span className="font-semibold">{attempts} / 25</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-600">Correctly Answered</span>
                        <span className="font-semibold text-green-600">{score}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-600">Accuracy</span>
                        <span className="font-semibold">{accuracy}%</span>
                    </div>
                    {/* 
           <div className="flex justify-between border-b pb-2">
            <span className="text-gray-600">Errors</span>
            <span className="font-semibold text-red-500">{analytics.errors}</span>
          </div>
          */}
                </div>
            </div>

            <button
                onClick={startGame}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
                Restart Assessment
            </button>
        </div>
    );
};
