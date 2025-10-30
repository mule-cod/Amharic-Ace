import React from 'react';
import { ALPHABET_DATA } from '../constants';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import SpeakerIcon from './icons/SpeakerIcon';
import Card from './common/Card';

const AlphabetExplorer: React.FC = () => {
  const { playAudio, isPlaying, isLoading, error } = useAudioPlayer();
  const [activeChar, setActiveChar] = React.useState<string | null>(null);

  const handlePlaySound = (char: string, transliteration: string) => {
    setActiveChar(char);
    playAudio(char);
  };
  
  return (
    <div>
      <Card className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">The Amharic Fidel (ፊደል)</h2>
        <p className="text-gray-300">Click on any character to hear its pronunciation. The Amharic script is an abugida, where each character represents a consonant-vowel combination.</p>
        <p className="text-sm text-gray-500 mt-2 italic">
          Tip: For future typing exercises, consider enabling an Amharic keyboard on your device.
        </p>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </Card>
      
      <div className="bg-black/50 backdrop-blur-md rounded-2xl shadow-lg shadow-green-500/10 p-4 overflow-x-auto border border-green-500/30">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="border-b-2 border-green-500/40">
              <th className="p-3"></th>
              {['ä', 'u', 'i', 'a', 'ē', 'ə', 'o'].map(vowel => (
                <th key={vowel} className="p-3 font-mono text-green-400">{vowel}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ALPHABET_DATA.map((row, rowIndex) => (
              <tr key={rowIndex} className="font-amharic text-2xl">
                <td className="p-3 border-r border-green-500/30 font-sans text-lg font-bold text-green-400">{row[0].char} family</td>
                {row.map((charData) => (
                  <td
                    key={charData.char + charData.transliteration}
                    className="p-2 border border-green-500/10 relative group cursor-pointer transition-all duration-300 hover:bg-green-500/10 hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] rounded-lg"
                    onClick={() => handlePlaySound(charData.char, charData.transliteration)}
                  >
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-3xl text-gray-100">{charData.char}</span>
                      <span className="text-sm text-gray-400 font-sans">{charData.transliteration}</span>
                    </div>
                    <div className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <SpeakerIcon 
                        isLoading={isLoading && activeChar === charData.char} 
                        isPlaying={isPlaying && activeChar === charData.char} 
                        className="w-5 h-5 text-gray-400"
                      />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlphabetExplorer;