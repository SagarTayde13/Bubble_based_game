import { create } from 'zustand';
import { generateQuestion } from '../core/MathEngine';

interface Bubble {
    id: string;
    expression: string;
    value: number;
    position: { x: number; y: number };
}

interface GameState {
    status: 'idle' | 'playing' | 'finished';
    level: number;
    score: number;
    timeLeft: number;

    // Analytics
    analytics: {
        totalQuestions: number;
        correctAnswers: number;
        totalTime: number;
        clickTimes: number[];
        errors: number;
    };

    // Turn state
    bubbles: Bubble[]; // Current 3 bubbles
    sortedValues: number[]; // Sorted values for validation
    nextExpectedIndex: number; // 0, 1, or 2

    // Actions
    startGame: () => void;
    endGame: () => void;
    clickBubble: (bubbleId: string, value: number) => void;
    // Internal helpers
    _generateLevel: () => void;
    handleWrongAnswer: () => void;
    handleCorrectAnswer: () => void;
    resetTimer: () => void;
    decrementTimer: (amount: number) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
    status: 'idle',
    level: 1,
    score: 0,
    bubbles: [],
    sortedValues: [],
    nextExpectedIndex: 0,
    timeLeft: 15,
    analytics: {
        totalQuestions: 0,
        correctAnswers: 0,
        totalTime: 0,
        clickTimes: [],
        errors: 0,
    },

    startGame: () => {
        const bubbles = generateQuestion(1);
        set({
            status: 'playing',
            level: 1,
            score: 0,
            timeLeft: 15,
            bubbles,
            sortedValues: bubbles.map((b: Bubble) => b.value).sort((a: number, b: number) => a - b),
            nextExpectedIndex: 0,
            analytics: {
                totalQuestions: 0,
                correctAnswers: 0,
                totalTime: 0,
                clickTimes: [],
                errors: 0,
            }
        });
    },

    endGame: () => set({ status: 'finished' }),

    _generateLevel: () => {
        const { level, analytics } = get();
        // Check if game over (25 questions total attempted)
        // Actually the prompt says: "Difficulty increases AFTER each correct question".
        // "Total questions: 25" implies fixed length?
        // Let's rely on total questions processed.
        if (analytics.totalQuestions >= 25) {
            set({ status: 'finished' });
            return;
        }

        const bubbles = generateQuestion(level);
        set({
            timeLeft: 15,
            bubbles,
            sortedValues: bubbles.map((b: Bubble) => b.value).sort((a: number, b: number) => a - b),
            nextExpectedIndex: 0
        });
    },

    clickBubble: (id: string, value: number) => {
        const { sortedValues, nextExpectedIndex, status } = get();
        if (status !== 'playing') return;

        const expectedValue = sortedValues[nextExpectedIndex];

        // Check correctness (Value based, floating point safe comparison if needed, but we use integers mostly)
        // Using small epsilon just in case of float math, though MathEngine returns integers usually
        if (Math.abs(value - expectedValue) < 0.0001) {
            // Correct click
            const newIndex = nextExpectedIndex + 1;

            // Remove the bubble from display? Or just mark it?
            // "Player must click bubbles in ASCENDING ORDER"
            // "New question loads immediately after Correct completion"
            // We usually remove clicked bubbles or disable them.
            // Let's filter it out of the visible list
            const remainingBubbles = get().bubbles.filter(b => b.id !== id);

            if (newIndex >= 3) {
                // Completed the sequence
                get().handleCorrectAnswer();
            } else {
                // Continue sequence
                set({
                    nextExpectedIndex: newIndex,
                    bubbles: remainingBubbles
                });
            }
        } else {
            // Incorrect order
            get().handleWrongAnswer();
        }
    },

    handleWrongAnswer: () => {
        const { analytics } = get();
        set({
            analytics: {
                ...analytics,
                totalQuestions: analytics.totalQuestions + 1,
                errors: analytics.errors + 1
            },
        });
        get()._generateLevel();
    },

    handleCorrectAnswer: () => {
        const { score, analytics, level } = get();
        set({
            score: score + 1,
            analytics: {
                ...analytics,
                totalQuestions: analytics.totalQuestions + 1,
                correctAnswers: analytics.correctAnswers + 1
            },
            level: Math.min(level + 1, 25)
        });
        get()._generateLevel();
    },

    resetTimer: () => set({ timeLeft: 15 }),

    decrementTimer: (dt: number) => {
        const { timeLeft, status } = get();
        if (status !== 'playing') return;

        const newTime = timeLeft - dt;
        if (newTime <= 0) {
            get().handleWrongAnswer(); // Timeout = Wrong
        } else {
            set({ timeLeft: newTime });
        }
    }

}));
