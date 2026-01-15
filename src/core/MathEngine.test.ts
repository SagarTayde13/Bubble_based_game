import { describe, it, expect } from 'vitest';
import { generateQuestion } from './MathEngine';

describe('MathEngine', () => {
    it('should generate 3 bubbles per question', () => {
        const bubbles = generateQuestion(1);
        expect(bubbles).toHaveLength(3);
    });

    it('should generate valid numeric values', () => {
        const bubbles = generateQuestion(5);
        bubbles.forEach(b => {
            expect(typeof b.value).toBe('number');
            expect(isFinite(b.value)).toBe(true);
        });
    });

    it('should generate unique values', () => {
        const bubbles = generateQuestion(10);
        const values = bubbles.map(b => b.value);
        const set = new Set(values);
        expect(set.size).toBe(3);
    });

    it('should assign positions within bounds', () => {
        const bubbles = generateQuestion(1);
        bubbles.forEach(b => {
            expect(b.position.x).toBeGreaterThanOrEqual(15);
            expect(b.position.x).toBeLessThanOrEqual(85);
            expect(b.position.y).toBeGreaterThanOrEqual(15);
            expect(b.position.y).toBeLessThanOrEqual(85);
        });
    });

    it('should handle higher difficulties without crashing', () => {
        for (let i = 1; i <= 25; i++) {
            const bubbles = generateQuestion(i);
            expect(bubbles).toHaveLength(3);
        }
    });
});
