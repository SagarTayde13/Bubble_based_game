import { evaluate } from 'mathjs';

export type Operator = '+' | '-' | '*' | '/' | '()' | '^2' | '^3' | 'sqrt';

interface DifficultyConfig {
    operators: Operator[];
    maxNumber: number;
    complexity: number; // Number of operations
}

const getLevelConfig = (level: number): DifficultyConfig => {
    if (level <= 5) return { operators: ['+', '-'], maxNumber: 20, complexity: 1 };
    if (level <= 10) return { operators: ['+', '-', '*', '/'], maxNumber: 15, complexity: 2 };
    if (level <= 15) return { operators: ['+', '-', '*', '/', '()'], maxNumber: 20, complexity: 2 };
    if (level <= 20) return { operators: ['+', '-', '*', '/', '()', '^2', 'sqrt'], maxNumber: 15, complexity: 2 }; // Squares/Roots
    return { operators: ['+', '-', '*', '/', '()', '^2', '^3', 'sqrt'], maxNumber: 30, complexity: 3 }; // Hard
};

const getRandomInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

const generateNumber = (max: number) => getRandomInt(1, max);

// Helper to check overlap
const isOverlapping = (pos: { x: number, y: number }, existing: { x: number, y: number }[]) => {
    // Assume 15% width/height approx for bubble size safety
    for (const p of existing) {
        const dx = p.x - pos.x;
        const dy = p.y - pos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 20) return true; // 20% distance threshold
    }
    return false;
}
const generateExpression = (config: DifficultyConfig): string => {
    // Simple recursive generator or template based
    // For robustness and valid BODMAS, we build string and validate

    const ops = config.operators;
    const pickOp = () => ops[Math.floor(Math.random() * ops.length)];

    // Basic builder
    let expr = '';
    // implementation details for simple 2-operand vs complex
    // ... (simplified for this step, will need robust logic)

    // Strategy:
    // 1. Generate a Base Expression
    // 2. Add complexity based on level

    const op = pickOp();
    const n1 = generateNumber(config.maxNumber);
    const n2 = generateNumber(config.maxNumber);

    if (op === '+') return `${n1} + ${n2}`;
    if (op === '-') return `${n1} - ${n2}`;
    if (op === '*') return `${n1} * ${n2}`;
    if (op === '/') {
        // Ensure clean division
        const product = n1 * n2;
        return `${product} / ${n1}`;
    }
    if (op === '^2') return `${getRandomInt(2, 12)}^2`;
    if (op === '^3') return `${getRandomInt(2, 6)}^3`;
    if (op === 'sqrt') {
        const square = n1 * n1;
        return `sqrt(${square})`;
    }

    // Fallback
    return `${n1} + ${n2}`;
};

// Advanced generator needed for Levels 11+ (Brackets, multi-step)
const generateComplexExpression = (level: number): string => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const config = getLevelConfig(level);
    let expr = "";
    let val = NaN;

    // Retry loop until valid integer/simple float
    while (isNaN(val) || val < 0 || !isFinite(val) || val > 1000 || (val % 1 !== 0)) { // Keep it integer for now for safety
        try {
            if (level <= 5) {
                // Simple A op B
                expr = `${generateNumber(20)} ${Math.random() > 0.5 ? '+' : '-'} ${generateNumber(20)}`;
            } else if (level <= 10) {
                // Include * /
                const ops = ['+', '-', '*', '/'];
                const op = ops[Math.floor(Math.random() * ops.length)];
                const a = generateNumber(15);
                const b = generateNumber(12);

                if (op === '/') {
                    expr = `${a * b} / ${b}`;
                } else {
                    expr = `${a} ${op} ${b}`;
                }
            } else if (level <= 15) {
                // Brackets: (A op B) op C
                // or A op (B op C)
                const ops = ['+', '-', '*'];
                const op1 = ops[Math.floor(Math.random() * ops.length)];
                const op2 = ops[Math.floor(Math.random() * ops.length)];
                const a = generateNumber(12);
                const b = generateNumber(12);
                const c = generateNumber(10);

                // (a + b) * c
                expr = `(${a} ${op1} ${b}) ${op2} ${c}`;
            } else if (level <= 20) {
                // Squares/Roots
                const type = Math.random();
                if (type < 0.3) {
                    // Square
                    expr = `${getRandomInt(2, 15)}^2`;
                    if (Math.random() > 0.5) expr += ` + ${generateNumber(10)}`;
                } else if (type < 0.6) {
                    // Sqrt
                    const sq = getRandomInt(2, 15);
                    expr = `sqrt(${sq * sq})`;
                    if (Math.random() > 0.5) expr += ` + ${generateNumber(10)}`;
                } else {
                    // Mixed
                    expr = `${generateNumber(20)} * ${generateNumber(5)} + ${generateNumber(10)}`;
                }
            } else {
                // Level 21-25 Mixed
                // Just chaotic valid math
                const base = generateNumber(10);
                expr = `${base}^2 + ${generateNumber(20)} - ${generateNumber(10)}`;
            }

            // Evaluate
            // Replace symbols for mathjs if needed, but mathjs handles most
            val = evaluate(expr);

        } catch (e) {
            continue;
        }
    }

    // Format expression for display (replace sqrt with √, etc)
    return expr;
}

export const generateQuestion = (level: number) => {
    const bubbles: { id: string; expression: string; value: number; position: { x: number; y: number } }[] = [];
    const definitions = new Set<number>();
    const positions: { x: number, y: number }[] = [];

    while (bubbles.length < 3) {
        const expr = generateComplexExpression(level);
        const val = evaluate(expr);

        if (!definitions.has(val)) {
            // Generate valid position
            let pos = { x: 50, y: 50 };
            let tries = 0;
            let valid = false;
            while (!valid && tries < 50) {
                pos = {
                    x: getRandomInt(15, 85),
                    y: getRandomInt(15, 85)
                };
                if (!isOverlapping(pos, positions)) valid = true;
                tries++;
            }

            definitions.add(val);
            positions.push(pos);

            // Format display
            const display = expr
                .replace('sqrt', '√')
                .replace(/\*/g, '×')
                .replace(/\//g, '÷');

            bubbles.push({
                id: Math.random().toString(36).substr(2, 9),
                expression: display,
                value: val,
                position: pos
            });
        }
    }

    return bubbles;
};
