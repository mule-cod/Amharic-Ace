import React, { useState, useRef, useEffect } from 'react';
import { ALPHABET_DATA } from '../constants';

interface AmharicKeyboardProps {
    onKeyPress: (key: string) => void;
    onBackspace: () => void;
}

// Base characters for the main keyboard layout, similar to Gboard
const keyboardLayout = [
    ['ሀ', 'ለ', 'ሐ', 'መ', 'ሠ', 'ረ', 'ሰ', 'ሸ', 'ቀ', 'በ'],
    ['ተ', 'ቸ', 'ኀ', 'ነ', 'ኘ', 'አ', 'ከ', 'ኸ', 'ወ', 'ዐ'],
    ['ዘ', 'ዠ', 'የ', 'ደ', 'ጀ', 'ገ', 'ጠ', 'ጨ', 'ጰ', 'ጸ'],
    ['ፀ', 'ፈ', 'ፐ']
];

// Full Fidel data to find variations
const fidelMap = new Map<string, string[]>();
ALPHABET_DATA.forEach(family => {
    if (family.length > 0) {
        fidelMap.set(family[0].char, family.map(c => c.char));
    }
});


const AmharicKeyboard: React.FC<AmharicKeyboardProps> = ({ onKeyPress, onBackspace }) => {
    const [activeKey, setActiveKey] = useState<string | null>(null);
    const popupRef = useRef<HTMLDivElement>(null);
    const keyRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

    const handleKeyClick = (key: string) => {
        setActiveKey(key);
    };

    const handleVariantClick = (variant: string) => {
        onKeyPress(variant);
        setActiveKey(null);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // Check if the click is outside the popup and also not on any keyboard key
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                 const target = event.target as HTMLElement;
                 if (!target.closest('.amharic-key')) {
                    setActiveKey(null);
                 }
            }
        };

        if (activeKey) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeKey]);
    
    const getPopupPosition = () => {
        if (!activeKey || !keyRefs.current[activeKey]) {
            return { display: 'none' };
        }
        const keyElement = keyRefs.current[activeKey]!;
        const keyRect = keyElement.getBoundingClientRect();
        const keyboardContainer = keyElement.closest('.amharic-keyboard-container');
        // FIX: Add null check for keyboardContainer to prevent accessing .height on a potentially incomplete object.
        if (!keyboardContainer) {
            return { display: 'none' };
        }
        const containerRect = keyboardContainer.getBoundingClientRect();

        return {
            position: 'absolute' as const,
            bottom: `${containerRect.height - (keyRect.top - containerRect.top)}px`,
            left: `${keyRect.left - containerRect.left + keyRect.width / 2}px`,
            transform: 'translateX(-50%)',
            zIndex: 10,
        };
    };

    const variants = activeKey ? fidelMap.get(activeKey) : null;

    return (
        <div className="amharic-keyboard-container relative bg-black/50 backdrop-blur-md rounded-2xl p-2 md:p-4 mt-6 border border-green-500/30 shadow-lg shadow-green-500/10 select-none">
            {/* Vowel Variants Popup */}
            {activeKey && variants && (
                <div
                    ref={popupRef}
                    style={getPopupPosition()}
                    className="flex bg-gray-900/90 backdrop-blur-lg border border-green-400 rounded-lg shadow-2xl shadow-green-500/30 p-2 gap-1"
                >
                    {variants.map(variant => (
                        <button
                            key={variant}
                            onClick={() => handleVariantClick(variant)}
                            className="font-amharic text-2xl w-10 h-10 flex items-center justify-center bg-gray-700 text-gray-100 rounded-md hover:bg-green-600 active:bg-green-500 transition-colors"
                        >
                            {variant}
                        </button>
                    ))}
                </div>
            )}

            {/* Main Keyboard Layout */}
            <div className="space-y-2">
                {keyboardLayout.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center gap-1 md:gap-2">
                        {row.map(key => (
                            <button
                                key={key}
                                // FIX: Wrap ref callback assignment in curly braces to ensure it returns void.
                                ref={el => { keyRefs.current[key] = el; }}
                                onClick={() => handleKeyClick(key)}
                                className="amharic-key font-amharic text-xl flex-1 h-12 flex items-center justify-center bg-gray-800/50 text-gray-200 rounded-md hover:bg-green-500/20 active:bg-green-500/40 transition-colors focus:outline-none focus:ring-1 focus:ring-green-400"
                            >
                                {key}
                            </button>
                        ))}
                    </div>
                ))}
                {/* Bottom row with Space and Backspace */}
                <div className="flex justify-center gap-1 md:gap-2">
                     <button
                        onClick={() => onKeyPress(' ')}
                        className="amharic-key flex-[8] h-12 flex items-center justify-center bg-gray-700/80 text-gray-200 rounded-md hover:bg-green-500/20 active:bg-green-500/40 transition-colors focus:outline-none focus:ring-1 focus:ring-green-400 font-semibold"
                    >
                        Space
                    </button>
                    <button
                        onClick={onBackspace}
                        className="amharic-key flex-[2] h-12 flex items-center justify-center bg-gray-700/80 text-gray-200 rounded-md hover:bg-red-500/20 active:bg-red-500/40 transition-colors focus:outline-none focus:ring-1 focus:ring-red-400 font-semibold"
                    >
                        Backspace
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AmharicKeyboard;