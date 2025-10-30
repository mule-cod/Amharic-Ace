import React, { useState } from 'react';
import { VOCABULARY_DATA } from '../constants';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import Card from './common/Card';
import SpeakerIcon from './icons/SpeakerIcon';
import CheckIcon from './icons/CheckIcon';
import { useAuth } from '../hooks/useAuth';
import { VocabularyWord } from '../types';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';

const VocabularyBuilder: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(Object.keys(VOCABULARY_DATA)[0]);
  const { playAudio, isPlaying, isLoading, error: audioError } = useAudioPlayer();
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const { currentUser, markWordAsLearned, addCustomWord, deleteCustomWord } = useAuth();
  
  const userWords = currentUser?.customData?.vocabulary ?? [];
  const progress = currentUser?.progress;

  const [showForm, setShowForm] = useState(false);
  const [newWord, setNewWord] = useState({ amharic: '', transliteration: '', english: '' });
  const [formError, setFormError] = useState<string | null>(null);

  const handlePlaySound = (amharic: string) => {
    setActiveWord(amharic);
    playAudio(amharic);
    markWordAsLearned(amharic);
  };

  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newWord.amharic || !newWord.english || !newWord.transliteration) {
      setFormError('Please fill in all fields.');
      return;
    }
    addCustomWord(newWord);
    setNewWord({ amharic: '', transliteration: '', english: '' });
    setShowForm(false);
    setSelectedCategory('My Words');
  };
  
  const handleDeleteWord = (wordToDelete: VocabularyWord) => {
    if (window.confirm(`Are you sure you want to delete "${wordToDelete.english}"?`)) {
      deleteCustomWord(wordToDelete.amharic);
    }
  };

  const categories = [...Object.keys(VOCABULARY_DATA)];
  if (userWords.length > 0) {
    if (!categories.includes('My Words')) {
        categories.push('My Words');
    }
  }

  const isMyWordsCategory = selectedCategory === 'My Words';
  const wordsToDisplay = isMyWordsCategory ? userWords : VOCABULARY_DATA[selectedCategory];

  const learnedInCategory = wordsToDisplay.filter(word => progress?.learnedVocabulary.includes(word.amharic)).length;
  const progressPercentage = wordsToDisplay.length > 0 ? (learnedInCategory / wordsToDisplay.length) * 100 : 0;
  
  return (
    <div>
      <Card className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Vocabulary Builder</h2>
            <p className="text-gray-300">Select a category, or add your own words to practice.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="w-full md:w-auto flex items-center justify-center gap-2 py-3 px-6 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105"
        >
          <PlusIcon className="w-5 h-5" />
          Add Word
        </button>
      </Card>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-20 p-4">
          <Card className="w-full max-w-lg border-green-400">
            <h3 className="text-2xl font-bold mb-4 text-green-400 neon-text">Add a New Word</h3>
            <form onSubmit={handleAddWord} className="space-y-4">
              <div>
                <label htmlFor="amharic-word" className="block text-gray-300 font-semibold mb-2">Amharic Word</label>
                <input id="amharic-word" type="text" value={newWord.amharic} onChange={(e) => setNewWord({...newWord, amharic: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500 font-amharic text-lg" placeholder="ለምሳሌ" />
              </div>
              <div>
                <label htmlFor="english-word" className="block text-gray-300 font-semibold mb-2">English Meaning</label>
                <input id="english-word" type="text" value={newWord.english} onChange={(e) => setNewWord({...newWord, english: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500" placeholder="e.g., Example" />
              </div>
              <div>
                <label htmlFor="trans-word" className="block text-gray-300 font-semibold mb-2">Transliteration</label>
                <input id="trans-word" type="text" value={newWord.transliteration} onChange={(e) => setNewWord({...newWord, transliteration: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500" placeholder="e.g., lemsale" />
              </div>
              {formError && <p className="text-red-500">{formError}</p>}
              <div className="flex justify-end gap-4 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-lg hover:bg-gray-600">Cancel</button>
                <button type="submit" className="py-2 px-4 font-bold text-white bg-green-600 rounded-lg shadow-md shadow-green-500/40 hover:bg-green-500">Add Word</button>
              </div>
            </form>
          </Card>
        </div>
      )}

      <div className="mb-6 flex flex-wrap justify-center gap-3">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 font-semibold rounded-full transition-all duration-300 border-2 ${
              selectedCategory === category
                ? 'bg-green-500/20 border-green-400 text-green-300 shadow-[0_0_10px_rgba(34,197,94,0.5)]'
                : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:border-green-500 hover:text-green-400'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {!isMyWordsCategory && (
        <Card className="mb-8">
            <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300 font-semibold">Category Progress</span>
                <span className="text-green-400 font-bold">{learnedInCategory} / {wordsToDisplay.length}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div className="bg-green-500 h-2.5 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" style={{ width: `${progressPercentage}%` }}></div>
            </div>
        </Card>
      )}

      {audioError && <p className="text-red-500 text-center mb-4">{audioError}</p>}

      {wordsToDisplay.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wordsToDisplay.map(word => {
                const isLearned = progress?.learnedVocabulary.includes(word.amharic);
                return (
                    <Card key={word.amharic} className="flex flex-col justify-between relative group">
                        {isLearned && !isMyWordsCategory && (
                            <div className="absolute top-3 right-3 text-green-400" title="Learned">
                                <CheckIcon className="w-7 h-7" />
                            </div>
                        )}
                        {isMyWordsCategory && (
                           <button onClick={() => handleDeleteWord(word)} className="absolute top-2 right-2 bg-gray-900/80 text-red-500 p-1.5 rounded-full hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100" aria-label="Delete word">
                                <TrashIcon className="w-5 h-5" />
                           </button>
                        )}
                        <div>
                        <p className="font-amharic text-4xl mb-2 text-gray-100">{word.amharic}</p>
                        <p className="text-lg text-gray-400">{word.transliteration}</p>
                        <p className="text-lg font-semibold text-green-400">{word.english}</p>
                        </div>
                        <button 
                        onClick={() => handlePlaySound(word.amharic)}
                        className="mt-4 self-end p-2 rounded-full hover:bg-green-500/10 transition-colors"
                        aria-label={`Play sound for ${word.english}`}
                        >
                        <SpeakerIcon 
                            isLoading={isLoading && activeWord === word.amharic} 
                            isPlaying={isPlaying && activeWord === word.amharic} 
                            className="w-7 h-7 text-gray-300"
                        />
                        </button>
                    </Card>
                )
            })}
        </div>
      ) : (
        <Card className="text-center py-12">
            <h3 className="text-xl text-gray-300">No words in this category yet.</h3>
            <p className="text-gray-400 mt-2">Click the "Add Word" button to add your own!</p>
        </Card>
      )}
    </div>
  );
};

export default VocabularyBuilder;