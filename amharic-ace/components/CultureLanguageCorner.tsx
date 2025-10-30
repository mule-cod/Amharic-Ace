import React, { useState } from 'react';
import Card from './common/Card';

const cultureData = [
  {
    key: 'teret',
    icon: '📖',
    title: 'ተረት',
    subtitle: 'Teret',
    description: 'Traditional fables and moral stories that teach values.',
  },
  {
    key: 'enkoklish',
    icon: '💭',
    title: 'እንቆቅልሽ',
    subtitle: 'Enkoklish',
    description: 'Fun riddles and mind teasers from Ethiopian culture.',
  },
  {
    key: 'anegager',
    icon: '✨',
    title: 'ምሳሌያዊ አነጋገር',
    subtitle: 'Məsalayawi Anägager',
    description: 'Figurative or metaphorical expressions used in Amharic language.',
  },
];

const CultureLanguageCorner: React.FC = () => {
  const [activeTab, setActiveTab] = useState(cultureData[0].key);
  const activeContent = cultureData.find(item => item.key === activeTab);

  return (
    <Card className="transition-all duration-300 hover:border-green-400 hover:shadow-2xl hover:shadow-green-500/30">
      <div className="flex flex-col sm:flex-row justify-center border-b-2 border-green-500/20 mb-6">
        {cultureData.map((item) => (
          <button
            key={item.key}
            onClick={() => setActiveTab(item.key)}
            className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 text-base sm:text-lg font-semibold transition-all duration-300 relative focus:outline-none ${
              activeTab === item.key
                ? 'text-green-300'
                : 'text-gray-400 hover:text-green-400'
            }`}
          >
            <span className="font-amharic">{item.title}</span> ({item.subtitle})
            {activeTab === item.key && (
              <span className="absolute bottom-[-2px] left-0 right-0 h-1 bg-green-400 rounded-t-full shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
            )}
          </button>
        ))}
      </div>

      {activeContent && (
        <div className="flex flex-col items-center text-center p-4 min-h-[150px] justify-center transition-opacity duration-500" key={activeContent.key}>
          <div className="text-5xl mb-3">{activeContent.icon}</div>
          <p className="text-gray-300 text-base">{activeContent.description}</p>
        </div>
      )}
    </Card>
  );
};

export default CultureLanguageCorner;
