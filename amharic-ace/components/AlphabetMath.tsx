import React, { useState, useEffect, useCallback } from 'react';
import { ALPHABET_MATH_DATA } from '../constants';
import Card from './common/Card';
import { AlphabetMathProblem } from '../types';

type Feedback = 'correct' | 'incorrect' | 'none';

const AlphabetMath: React.FC = () => {
    const [problem, setProblem] = useState<AlphabetMathProblem | null>(null);
    const [userInput, setUserInput] = useState('');
    const [feedback, setFeedback] = useState<Feedback>('none');

    const loadNewProblem = useCallback(() => {
        const randomIndex = Math.floor(Math.random() * ALPHABET_MATH_DATA.length);
        setProblem(ALPHABET_MATH_DATA[randomIndex]);
        setUserInput('');
        setFeedback('none');
    }, []);

    useEffect(() => {
        loadNewProblem();
    }, [loadNewProblem]);

    const handleCheckAnswer = (e: React.FormEvent) => {
        e.preventDefault();
        if (!problem) return;
        if (userInput.trim() === problem.answer) {
            setFeedback('correct');
        } else {
            setFeedback('incorrect');
        }
    };

    const getFeedbackUI = () => {
        if (feedback === 'correct') {
            return (
                <div className="mt-4 text-center p-4 rounded-lg bg-green-500/20 text-green-300">
                    <p className="font-bold text-xl">Correct! 🎉</p>
                    <p>{problem?.parts.join(' + ')} = {problem?.answer}</p>
                </div>
            );
        }
        if (feedback === 'incorrect') {
            return (
                 <div className="mt-4 text-center p-4 rounded-lg bg-red-500/20 text-red-300">
                    <p className="font-bold text-xl">Not quite. Try again!</p>
                    <p>The correct answer is: <span className="font-amharic text-2xl">{problem?.answer}</span></p>
                </div>
            );
        }
        return null;
    };

    if (!problem) {
        return <Card>Loading problem...</Card>;
    }

    return (
        <div>
            <Card className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Alphabet Math</h2>
                <p className="text-gray-300">Combine the characters to form a word. Type your answer and check your work!</p>
                 <p className="text-sm text-yellow-400 mt-2">Tip: Make sure you have an Amharic keyboard enabled on your device.</p>
            </Card>

            <Card className="max-w-md mx-auto">
                <div className="flex items-center justify-center space-x-4 my-8">
                    {problem.parts.map((part, index) => (
                        <React.Fragment key={index}>
                            <div className="bg-gray-800/60 p-4 rounded-lg border-2 border-gray-700">
                                <span className="font-amharic text-5xl text-white">{part}</span>
                            </div>
                            {index < problem.parts.length - 1 && <span className="text-4xl text-green-400">+</span>}
                        </React.Fragment>
                    ))}
                    <span className="text-4xl text-green-400">=</span>
                    <div className="bg-gray-800/60 p-4 rounded-lg border-2 border-gray-700">
                        <span className="font-amharic text-5xl text-gray-500">?</span>
                    </div>
                </div>

                <form onSubmit={handleCheckAnswer} className="flex gap-4">
                    <input 
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500 font-amharic text-2xl text-center"
                        placeholder="መልስ"
                        disabled={feedback === 'correct'}
                    />
                     <button
                        type="submit"
                        disabled={feedback === 'correct' || !userInput.trim()}
                        className="py-3 px-6 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 transition-all disabled:bg-gray-600 disabled:shadow-none disabled:cursor-not-allowed"
                    >
                        Check
                    </button>
                </form>

                {getFeedbackUI()}

                <div className="mt-6 flex justify-center">
                    <button
                        onClick={loadNewProblem}
                        className="py-3 px-8 font-bold text-white bg-blue-600 rounded-lg shadow-lg shadow-blue-500/40 hover:bg-blue-500 transition-all"
                    >
                        Next Problem
                    </button>
                </div>
            </Card>

        </div>
    );
};

export default AlphabetMath;