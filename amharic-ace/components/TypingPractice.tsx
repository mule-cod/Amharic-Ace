import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TYPING_PRACTICE_DATA } from '../constants';
import Card from './common/Card';
import AmharicKeyboard from './AmharicKeyboard';
import KeyboardIcon from './icons/KeyboardIcon';

type Status = 'waiting' | 'typing' | 'finished';

const TypingPractice: React.FC = () => {
    const [level, setLevel] = useState('Simple Words');
    const [practiceText, setPracticeText] = useState('');
    const [userInput, setUserInput] = useState('');
    const [status, setStatus] = useState<Status>('waiting');
    const [startTime, setStartTime] = useState<number | null>(null);
    const [errors, setErrors] = useState(0);
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(100);
    const [showKeyboard, setShowKeyboard] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);

    const resetState = useCallback(() => {
        const texts = TYPING_PRACTICE_DATA[level];
        const randomText = texts[Math.floor(Math.random() * texts.length)];
        setPracticeText(randomText);
        setUserInput('');
        setStatus('waiting');
        setStartTime(null);
        setErrors(0);
        setWpm(0);
        setAccuracy(100);
        containerRef.current?.focus();
    }, [level]);

    useEffect(() => {
        resetState();
    }, [level, resetState]);

    const handleVirtualKeyPress = useCallback((key: string) => {
        if (status === 'finished') return;

        if (status === 'waiting' && key.length === 1) {
            setStatus('typing');
            setStartTime(Date.now());
        }

        if (userInput.length < practiceText.length && key.length === 1) {
            if (key !== practiceText[userInput.length]) {
                setErrors(prev => prev + 1);
            }
            setUserInput(prev => prev + key);
        }
    }, [status, userInput.length, practiceText.length]);

    const handleVirtualBackspace = useCallback(() => {
        if (status === 'finished' || status === 'waiting') return;
        setUserInput(prev => prev.slice(0, -1));
    }, [status]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta') {
            return;
        }

        e.preventDefault(); // Prevent default browser actions like space scrolling

        if (e.key === 'Backspace') {
            handleVirtualBackspace();
        } else if (e.key.length === 1) { // Handle character input
            handleVirtualKeyPress(e.key);
        }
    };
    
    // Calculate stats on user input change
    useEffect(() => {
        if (status === 'typing' && startTime) {
            const elapsedTime = (Date.now() - startTime) / 1000; // in seconds
            
            // WPM calculation
            const wordsTyped = (userInput.length / 5);
            const wpm = elapsedTime > 0 ? (wordsTyped / (elapsedTime / 60)) : 0;
            setWpm(Math.round(wpm));

            // Accuracy calculation
            const totalTyped = userInput.length;
            const currentAccuracy = totalTyped > 0 ? ((totalTyped - errors) / totalTyped) * 100 : 100;
            setAccuracy(Math.round(currentAccuracy));

            // Check if finished
            if (userInput.length === practiceText.length) {
                setStatus('finished');
            }
        }
    }, [userInput, errors, startTime, status, practiceText.length]);


    const renderText = () => {
        return practiceText.split('').map((char, index) => {
            let className = 'text-gray-500';
            const isTyped = index < userInput.length;
            const isCurrent = index === userInput.length;

            if (isTyped) {
                className = userInput[index] === char ? 'text-green-400' : 'text-red-500 bg-red-500/20 rounded';
            } else if (isCurrent) {
                className = 'text-gray-300 animate-pulse bg-green-500/20 rounded';
            }
            
            return <span key={index} className={`transition-all duration-150 p-0.5 ${className}`}>{char}</span>;
        });
    };

    return (
        <div>
            <Card className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Typing Practice</h2>
                <p className="text-gray-300">Select a level, click the text area, and start typing to test your speed and accuracy.</p>
                <p className="text-sm text-yellow-400 mt-2">Tip: You can use your physical keyboard or the virtual keyboard below.</p>
            </Card>

            <div className="mb-6 flex flex-wrap justify-center items-center gap-3">
                {Object.keys(TYPING_PRACTICE_DATA).map(levelName => (
                    <button
                        key={levelName}
                        onClick={() => setLevel(levelName)}
                        disabled={status === 'typing'}
                        className={`px-4 py-2 font-semibold rounded-full transition-all duration-300 border-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                            level === levelName
                                ? 'bg-green-500/20 border-green-400 text-green-300 shadow-[0_0_10px_rgba(34,197,94,0.5)]'
                                : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:border-green-500 hover:text-green-400'
                        }`}
                    >
                        {levelName}
                    </button>
                ))}
                 <button
                    onClick={() => setShowKeyboard(!showKeyboard)}
                    className={`p-2.5 font-semibold rounded-full transition-all duration-300 border-2 ${
                        showKeyboard
                            ? 'bg-green-500/20 border-green-400 text-green-300'
                            : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:border-green-500'
                    }`}
                    title={showKeyboard ? "Hide Virtual Keyboard" : "Show Virtual Keyboard"}
                >
                    <KeyboardIcon className="w-6 h-6" />
                </button>
            </div>

            <Card className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                 <div>
                    <p className="text-sm text-gray-400">WPM</p>
                    <p className="text-3xl font-bold text-green-400">{wpm}</p>
                </div>
                <div>
                    <p className="text-sm text-gray-400">Accuracy</p>
                    <p className="text-3xl font-bold text-green-400">{accuracy}%</p>
                </div>
                 <div>
                    <p className="text-sm text-gray-400">Errors</p>
                    <p className="text-3xl font-bold text-red-400">{errors}</p>
                </div>
                 <div>
                    <p className="text-sm text-gray-400">Progress</p>
                    <p className="text-3xl font-bold text-green-400">{userInput.length} / {practiceText.length}</p>
                </div>
            </Card>

            <div
                ref={containerRef}
                tabIndex={0}
                onKeyDown={handleKeyDown}
                className="bg-black/50 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-green-500/30 shadow-lg shadow-green-500/10 cursor-text focus:outline-none focus:ring-2 focus:ring-green-400"
            >
                <p className="font-amharic text-3xl tracking-wider leading-relaxed select-none">
                    {renderText()}
                </p>
            </div>

            {showKeyboard && (
                <AmharicKeyboard
                    onKeyPress={handleVirtualKeyPress}
                    onBackspace={handleVirtualBackspace}
                />
            )}
            
            <div className="mt-6 flex justify-center">
                <button
                    onClick={resetState}
                    className="py-3 px-8 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105"
                >
                    {status === 'finished' ? 'Try Again' : 'Restart'}
                </button>
            </div>
            
             {status === 'finished' && (
                <Card className="mt-8 max-w-md mx-auto text-center border-yellow-400/50">
                    <h3 className="text-2xl font-bold text-yellow-300 neon-text">Practice Complete!</h3>
                    <p className="text-lg mt-2">Final WPM: <span className="font-bold">{wpm}</span></p>
                    <p className="text-lg">Final Accuracy: <span className="font-bold">{accuracy}%</span></p>
                </Card>
            )}

        </div>
    );
};

export default TypingPractice;