import React, { useState } from 'react';
import { PARAGRAPH_READING_DATA } from '../constants';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import Card from './common/Card';
import SpeakerIcon from './icons/SpeakerIcon';
import BookOpenIcon from './icons/BookOpenIcon';

const ParagraphReading: React.FC = () => {
  const [selectedParagraph, setSelectedParagraph] = useState(PARAGRAPH_READING_DATA[0]);
  const [showTranslation, setShowTranslation] = useState(false);
  const { playAudio, isPlaying, isLoading, error } = useAudioPlayer();

  const handlePlaySound = (text: string) => {
    playAudio(text);
  };

  return (
    <div>
      <Card className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Paragraph Reading Practice</h2>
        <p className="text-gray-300">Improve your reading fluency. Select a topic, read the Amharic text, and listen to the pronunciation.</p>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </Card>

      <div className="mb-6 flex flex-wrap justify-center gap-3">
        {PARAGRAPH_READING_DATA.map(p => (
          <button
            key={p.title}
            onClick={() => {
                setSelectedParagraph(p);
                setShowTranslation(false);
            }}
            className={`px-4 py-2 font-semibold rounded-full transition-all duration-300 border-2 ${
              selectedParagraph.title === p.title
                ? 'bg-green-500/20 border-green-400 text-green-300 shadow-[0_0_10px_rgba(34,197,94,0.5)]'
                : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:border-green-500 hover:text-green-400'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>
      
      <Card>
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-gray-100">{selectedParagraph.title}</h3>
            <button 
                onClick={() => handlePlaySound(selectedParagraph.amharic_text)}
                className="p-3 rounded-full hover:bg-green-500/10 transition-colors"
                aria-label={`Play audio for ${selectedParagraph.title}`}
                disabled={isLoading}
            >
                <SpeakerIcon 
                    isLoading={isLoading} 
                    isPlaying={isPlaying}
                    className="w-8 h-8 text-blue-400"
                />
            </button>
        </div>

        <div className="bg-black/20 p-4 rounded-lg border border-green-500/20">
             <p className="font-amharic text-2xl leading-relaxed text-gray-200">{selectedParagraph.amharic_text}</p>
        </div>
        
        <div className="mt-4">
            <button 
                onClick={() => setShowTranslation(!showTranslation)}
                className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
            >
                <BookOpenIcon className="w-5 h-5" />
                <span>{showTranslation ? 'Hide' : 'Show'} Translation</span>
            </button>
            {showTranslation && (
                 <div className="mt-2 bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <p className="text-gray-300 italic">{selectedParagraph.english_translation}</p>
                </div>
            )}
        </div>

      </Card>
    </div>
  );
};

export default ParagraphReading;