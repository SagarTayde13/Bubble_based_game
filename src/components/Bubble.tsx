import React from 'react';

interface BubbleProps {
    id: string;
    expression: string;
    value: number;
    onClick: (id: string, value: number) => void;
    position: { x: number; y: number };
}

export const Bubble: React.FC<BubbleProps> = ({ id, expression, value, onClick, position }) => {
    return (
        <button
            onClick={(e) => {
                // Prevent default to avoid any focus issues or double clicks
                e.preventDefault();
                onClick(id, value);
            }}
            style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
            }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 
                 w-32 h-32 rounded-full 
                 bg-white border-2 border-gray-200 shadow-sm hover:border-blue-400 hover:bg-gray-50
                 flex items-center justify-center 
                 transition-colors duration-150 ease-in-out cursor-pointer
                 select-none active:scale-95"
        >
            <span className="text-xl font-bold text-gray-800 pointer-events-none">
                {expression}
            </span>
        </button>
    );
};
