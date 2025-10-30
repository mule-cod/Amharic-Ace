import React, { useState, useMemo, useEffect } from 'react';
import { PHRASE_DATA } from '../constants';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import Card from './common/Card';
import SpeakerIcon from './icons/SpeakerIcon';
import { Phrase } from '../types';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';
import { useAuth } from '../hooks/useAuth';
import ArrowUpIcon from './icons/ArrowUpIcon';

const Phrasebook: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(Object.keys(PHRASE_DATA)[0]);
  const { playAudio, isPlaying, isLoading, error: audioError } = useAudioPlayer();
  const [activePhrase, setActivePhrase] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showGoToTop, setShowGoToTop] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [newPhrase, setNewPhrase] = useState({ amharic: '', transliteration: '', english: '' });
  const [formError, setFormError] = useState<string | null>(null);
  
  const { currentUser, addCustomPhrase, deleteCustomPhrase } = useAuth();
  const userPhrases = currentUser?.customData?.phrases ?? [];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowGoToTop(true);
      } else {
        setShowGoToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handlePlaySound = (amharic: string) => {
    setActivePhrase(amharic);
    playAudio(amharic);
  };
  
  const handleAddPhrase = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newPhrase.amharic || !newPhrase.english || !newPhrase.transliteration) {
      setFormError('Please fill in all fields.');
      return;
    }
    addCustomPhrase(newPhrase);
    setNewPhrase({ amharic: '', transliteration: '', english: '' });
    setShowForm(false);
    setSelectedCategory('My Phrases');
  };
  
  const handleDeletePhrase = (phraseToDelete: Phrase) => {
    if (window.confirm(`Are you sure you want to delete this phrase?`)) {
      deleteCustomPhrase(phraseToDelete.amharic);
    }
  };

  const categories = [...Object.keys(PHRASE_DATA)];
  if (userPhrases.length > 0) {
    if (!categories.includes('My Phrases')) {
        categories.push('My Phrases');
    }
  }

  const isMyPhrasesCategory = selectedCategory === 'My Phrases';
  const phrasesForCategory = isMyPhrasesCategory ? userPhrases : PHRASE_DATA[selectedCategory];

  const filteredPhrases = useMemo(() => {
    if (!searchQuery) {
      return phrasesForCategory;
    }
    return phrasesForCategory.filter(phrase =>
      phrase.amharic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      phrase.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
      phrase.transliteration.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [phrasesForCategory, searchQuery]);
  
  return (
    <div>
      <Card className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Phrasebook</h2>
          <p className="text-gray-300">Learn useful phrases for everyday conversations.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="w-full md:w-auto flex items-center justify-center gap-2 py-3 px-6 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105"
        >
          <PlusIcon className="w-5 h-5" />
          Add Phrase
        </button>
      </Card>
      
       {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-20 p-4">
          <Card className="w-full max-w-lg border-green-400">
            <h3 className="text-2xl font-bold mb-4 text-green-400 neon-text">Add a New Phrase</h3>
            <form onSubmit={handleAddPhrase} className="space-y-4">
              <div>
                <label htmlFor="amharic-phrase" className="block text-gray-300 font-semibold mb-2">Amharic Phrase</label>
                <input id="amharic-phrase" type="text" value={newPhrase.amharic} onChange={(e) => setNewPhrase({...newPhrase, amharic: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500 font-amharic text-lg" placeholder="አማርኛ መማር በጣም አስደሳች ነው" />
              </div>
              <div>
                <label htmlFor="english-phrase" className="block text-gray-300 font-semibold mb-2">English Meaning</label>
                <input id="english-phrase" type="text" value={newPhrase.english} onChange={(e) => setNewPhrase({...newPhrase, english: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500" placeholder="e.g., Learning Amharic is very fun" />
              </div>
              <div>
                <label htmlFor="trans-phrase" className="block text-gray-300 font-semibold mb-2">Transliteration</label>
                <input id="trans-phrase" type="text" value={newPhrase.transliteration} onChange={(e) => setNewPhrase({...newPhrase, transliteration: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500" placeholder="e.g., amarigna memar betam asdesach new" />
              </div>
              {formError && <p className="text-red-500">{formError}</p>}
              <div className="flex justify-end gap-4 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-lg hover:bg-gray-600">Cancel</button>
                <button type="submit" className="py-2 px-4 font-bold text-white bg-green-600 rounded-lg shadow-md shadow-green-500/40 hover:bg-green-500">Add Phrase</button>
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
      
      <div className="mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search phrases..."
            className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
          />
      </div>

       {audioError && <p className="text-red-500 text-center mb-4">{audioError}</p>}

      <div className="space-y-4">
        {filteredPhrases.length > 0 ? (
          filteredPhrases.map(phrase => (
            <Card key={phrase.amharic} className="flex items-center justify-between group">
              <div className="flex-1">
                <p className="font-amharic text-xl mb-1 text-gray-100">{phrase.amharic}</p>
                <p className="text-md text-gray-400">{phrase.transliteration}</p>
                <p className="text-md font-semibold text-green-400 mt-1">{phrase.english}</p>
              </div>
              <div className="flex items-center">
                {isMyPhrasesCategory && (
                    <button onClick={() => handleDeletePhrase(phrase)} className="mr-2 text-red-500 p-2 rounded-full hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Delete phrase">
                      <TrashIcon className="w-6 h-6" />
                    </button>
                )}
                <button 
                  onClick={() => handlePlaySound(phrase.amharic)}
                  className="ml-4 p-3 rounded-full hover:bg-green-500/10 transition-colors"
                  aria-label={`Play sound for ${phrase.english}`}
                >
                  <SpeakerIcon 
                    isLoading={isLoading && activePhrase === phrase.amharic} 
                    isPlaying={isPlaying && activePhrase === phrase.amharic}
                    className="w-7 h-7 text-gray-300"
                  />
                </button>
              </div>
            </Card>
          ))
        ) : (
          <Card className="text-center">
            <p className="text-gray-400">No phrases found for your search.</p>
          </Card>
        )}
      </div>

      {showGoToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-green-600 text-white p-4 rounded-full shadow-lg shadow-green-500/40 hover:bg-green-500 hover:scale-110 transition-all duration-300 z-20 animate-glow-pulse"
          aria-label="Go to top"
        >
          <ArrowUpIcon className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default Phrasebook;