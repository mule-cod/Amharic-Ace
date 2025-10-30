import React from 'react';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import Card from './common/Card';
import SpeakerIcon from './icons/SpeakerIcon';

const pronunciationData = {
  vowels: [
    {
      sound: 'ə (e.g., in ሀ)',
      explanation: 'The "schwa" sound, like the \'a\' in "about". A very common, neutral vowel.',
      example: { amharic: 'እጅ', transliteration: 'əğ', english: 'Hand' }
    },
    {
      sound: 'u (e.g., in ሁ)',
      explanation: 'Like the "oo" in "moon".',
      example: { amharic: 'ውሃ', transliteration: 'wəha', english: 'Water' }
    },
    {
      sound: 'i (e.g., in ሂ)',
      explanation: 'Like the "ee" in "see".',
      example: { amharic: 'ሂድ', transliteration: 'hid', english: 'Go' }
    },
    {
      sound: 'a (e.g., in ሃ)',
      explanation: 'Like the "a" in "father".',
      example: { amharic: 'አባት', transliteration: 'abat', english: 'Father' }
    },
    {
      sound: 'ē (e.g., in ሄ)',
      explanation: 'Like the "ay" in "say".',
      example: { amharic: 'እናቴ', transliteration: 'ənatē', english: 'My mother' }
    },
    {
      sound: 'o (e.g., in ሆ)',
      explanation: 'Like the "o" in "go".',
      example: { amharic: 'ሰኞ', transliteration: 'säño', english: 'Monday' }
    }
  ],
  ejectives: [
    {
      sound: "p' (ጰ)",
      explanation: 'An "explosive" p sound. Made by building up pressure in the mouth with the glottis closed, then releasing.',
      example: { amharic: 'ጰንጠረ', transliteration: "p'änṭärä", english: 'He bounced' }
    },
    {
      sound: "t' (ጠ)",
      explanation: 'An "explosive" t sound. Similar to p\', but with the tongue at the roof of the mouth.',
      example: { amharic: 'ጠረጴዛ', transliteration: "t'äräp'ēza", english: 'Table' }
    },
    {
      sound: "ch' (ጨ)",
      explanation: 'An "explosive" ch sound, as in "church".',
      example: { amharic: 'ጨረቃ', transliteration: "č'äräqa", english: 'Moon' }
    },
    {
      sound: "k' (ቀ)",
      explanation: 'An "explosive" k sound. Made further back in the throat than a regular k.',
      example: { amharic: 'ቀን', transliteration: "qän", english: 'Day' }
    },
    {
      sound: "s' (ጸ)",
      explanation: 'An "explosive" s sound. Has a sharp, distinct sound compared to the regular s (ሰ).',
      example: { amharic: 'ጸሐይ', transliteration: "s'äḥay", english: 'Sun' }
    }
  ]
};

const PronunciationGuide: React.FC = () => {
  const { playAudio, isPlaying, isLoading, error } = useAudioPlayer();
  const [activeWord, setActiveWord] = React.useState<string | null>(null);

  const handlePlaySound = (amharic: string) => {
    setActiveWord(amharic);
    playAudio(amharic);
  };

  const renderSection = (title: string, data: typeof pronunciationData.vowels) => (
    <div className="mb-12">
      <h3 className="text-2xl font-bold text-green-400 neon-text mb-4 border-b-2 border-green-500/30 pb-2">{title}</h3>
      <div className="space-y-4">
        {data.map(item => (
          <Card key={item.sound}>
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h4 className="text-xl font-bold text-gray-100">{item.sound}</h4>
                <p className="text-gray-400 my-2">{item.explanation}</p>
                <div className="flex items-center flex-wrap gap-x-4 gap-y-1 bg-gray-900/60 p-2 rounded-md">
                  <p className="font-semibold text-gray-300">Example:</p>
                  <p className="font-amharic text-2xl text-green-300">{item.example.amharic}</p>
                  <p className="text-gray-500">({item.example.transliteration})</p>
                  <p className="font-medium">- "{item.example.english}"</p>
                </div>
              </div>
              <button
                onClick={() => handlePlaySound(item.example.amharic)}
                className="p-3 rounded-full hover:bg-green-500/10 transition-colors self-center ml-2"
                aria-label={`Play sound for ${item.example.english}`}
              >
                <SpeakerIcon
                  isLoading={isLoading && activeWord === item.example.amharic}
                  isPlaying={isPlaying && activeWord === item.example.amharic}
                  className="w-8 h-8 text-blue-400"
                />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <Card className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Amharic Pronunciation Guide</h2>
        <p className="text-gray-300 max-w-3xl mx-auto">Mastering pronunciation is key to speaking Amharic confidently. This guide covers some of the fundamental and unique sounds in the language. Click the speaker icon to hear examples.</p>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </Card>

      {renderSection('Vowels', pronunciationData.vowels)}
      
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-green-400 neon-text mb-4 border-b-2 border-green-500/30 pb-2">Ejective Consonants</h3>
        <Card className="border-yellow-500/50">
            <p className="text-yellow-300">Ejectives (or "explosive" sounds) are a distinctive feature of Amharic. They are produced by closing the vocal cords, building up air pressure in the mouth, and then releasing the sound with a sharp 'pop'. They have no vibration in the throat, unlike their regular counterparts.</p>
        </Card>
        <div className="space-y-4 mt-4">
          {pronunciationData.ejectives.map(item => (
            <Card key={item.sound}>
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-4">
                  <h4 className="text-xl font-bold text-gray-100">{item.sound}</h4>
                  <p className="text-gray-400 my-2">{item.explanation}</p>
                  <div className="flex items-center flex-wrap gap-x-4 gap-y-1 bg-gray-900/60 p-2 rounded-md">
                    <p className="font-semibold text-gray-300">Example:</p>
                    <p className="font-amharic text-2xl text-green-300">{item.example.amharic}</p>
                    <p className="text-gray-500">({item.example.transliteration})</p>
                    <p className="font-medium">- "{item.example.english}"</p>
                  </div>
                </div>
                <button
                  onClick={() => handlePlaySound(item.example.amharic)}
                  className="p-3 rounded-full hover:bg-green-500/10 transition-colors self-center ml-2"
                  aria-label={`Play sound for ${item.example.english}`}
                >
                  <SpeakerIcon
                    isLoading={isLoading && activeWord === item.example.amharic}
                    isPlaying={isPlaying && activeWord === item.example.amharic}
                    className="w-8 h-8 text-blue-400"
                  />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
};

export default PronunciationGuide;
