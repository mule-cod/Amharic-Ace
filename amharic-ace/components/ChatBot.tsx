import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { ChatMessage } from '../types';
import Card from './common/Card';
import SendIcon from './icons/SendIcon';
import { ALPHABET_DATA } from '../constants';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import SpeakerIcon from './icons/SpeakerIcon';

const ChatBot: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showAlphabetGuide, setShowAlphabetGuide] = useState(false);
    
    const { playAudio, isLoading: isAudioLoading, isPlaying: isAudioPlaying } = useAudioPlayer();
    const [activeChar, setActiveChar] = useState<string | null>(null);

    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Initialize chat session
    useEffect(() => {
        if (!chatRef.current) {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            chatRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: "You are a friendly and helpful assistant for an Amharic language learning app called Amharic Ace. Your goal is to help users learn Amharic. You can answer questions about grammar, vocabulary, culture, and provide translations. Keep your responses concise and encouraging.",
                },
            });

            // Add initial welcome message from the bot
            setMessages([
                {
                    role: 'model',
                    parts: [{ text: "Selam! I'm your Amharic learning assistant. How can I help you today?" }]
                }
            ]);
        }
    }, []);
    
    // Auto-scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chatRef.current) return;
        
        const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        
        try {
            const stream = await chatRef.current.sendMessageStream({ message: input });

            let modelResponse = '';
            setMessages(prev => [...prev, { role: 'model', parts: [{ text: '' }] }]);

            for await (const chunk of stream) {
                modelResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = { role: 'model', parts: [{ text: modelResponse }] };
                    return newMessages;
                });
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { role: 'model', parts: [{ text: "Sorry, I encountered an error. Please try again." }] };
                return newMessages;
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handlePlayChar = (char: string) => {
        setActiveChar(char);
        playAudio(char);
    };

    return (
        <div className="flex flex-col items-center justify-center w-full">
            <Card className="w-full max-w-3xl h-[75vh] flex flex-col p-0 border-2 border-green-500/50">
                {/* Header */}
                <div className="p-4 border-b border-green-500/30 text-center">
                    <h2 className="text-3xl font-bold text-green-400 neon-text">AI Assistant</h2>
                    <p className="text-gray-300 mt-1">Ask me anything about Amharic language and culture!</p>
                     <button 
                        onClick={() => setShowAlphabetGuide(!showAlphabetGuide)}
                        className="mt-3 text-sm text-green-400 hover:text-green-300 underline focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                    >
                        {showAlphabetGuide ? 'Hide' : 'Show'} Full Alphabet Guide
                    </button>
                </div>

                {/* Alphabet Guide */}
                {showAlphabetGuide && (
                    <div className="p-4 border-b border-green-500/30 bg-black/20">
                        <h3 className="text-lg font-bold text-green-300 mb-2 text-center neon-text">Amharic Fidel (ፊደል)</h3>
                        <div className="max-h-48 overflow-y-auto pr-2">
                             <div className="space-y-1">
                                {ALPHABET_DATA.map((row, rowIndex) => (
                                    <div key={rowIndex} className="grid grid-cols-7 gap-1">
                                        {row.map((charData) => (
                                            <button
                                                key={charData.char}
                                                onClick={() => handlePlayChar(charData.char)}
                                                className="relative p-1 rounded-md hover:bg-green-500/20 focus:bg-green-500/20 outline-none transition-colors flex flex-col items-center justify-center aspect-square"
                                                disabled={isAudioLoading}
                                            >
                                                { (isAudioLoading || isAudioPlaying) && activeChar === charData.char ? (
                                                    <SpeakerIcon isLoading={isAudioLoading} isPlaying={isAudioPlaying} className="w-6 h-6 text-blue-400" />
                                                ) : (
                                                    <>
                                                        <span className="font-amharic text-xl sm:text-2xl text-gray-100">{charData.char}</span>
                                                        <span className="hidden sm:block text-xs text-gray-400">{charData.transliteration}</span>
                                                    </>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Messages */}
                <div className="flex-grow p-4 overflow-y-auto">
                    <div className="space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] px-4 py-2 rounded-xl ${msg.role === 'user' ? 'bg-green-500/20 text-gray-200' : 'bg-gray-700/50 text-gray-300'}`}>
                                    <p style={{ whiteSpace: 'pre-wrap' }}>{msg.parts[0].text}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="max-w-[80%] px-4 py-2 rounded-xl bg-gray-700/50 text-gray-300">
                                    <span className="animate-pulse">...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input */}
                <div className="p-4 border-t border-green-500/30">
                    <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask a question..."
                            className="flex-1 px-4 py-2 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            className="p-3 bg-green-600 rounded-lg text-white disabled:bg-gray-500 transition-colors shadow-md shadow-green-500/30"
                            disabled={isLoading || !input.trim()}
                        >
                            <SendIcon className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </Card>
        </div>
    );
};

export default ChatBot;