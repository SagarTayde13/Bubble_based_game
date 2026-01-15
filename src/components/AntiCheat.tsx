import React, { useEffect } from 'react';

interface AntiCheatProps {
    children: React.ReactNode;
}

export const AntiCheat: React.FC<AntiCheatProps> = ({ children }) => {
    useEffect(() => {
        const preventContext = (e: MouseEvent) => e.preventDefault();
        const preventSelect = (e: Event) => e.preventDefault();

        document.addEventListener('contextmenu', preventContext);
        document.addEventListener('selectstart', preventSelect);

        return () => {
            document.removeEventListener('contextmenu', preventContext);
            document.removeEventListener('selectstart', preventSelect);
        };
    }, []);

    return <div className="w-full h-full select-none">{children}</div>;
};
