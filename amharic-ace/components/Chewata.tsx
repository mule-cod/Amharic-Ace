import React, { useState, useEffect } from 'react';
import Card from './common/Card';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import { useAuth } from '../hooks/useAuth';
import { ChewataItem } from '../types';
import { CHEWATA_DATA } from '../constants';

type Category = 'Teret' | 'Enkoklish' | 'Mesalayawi';

const categories: { key: Category; title: string; storageKey: string }[] = [
  { key: 'Teret', title: 'ተረት (Teret)', storageKey: 'amharicAceTeret' },
  { key: 'Enkoklish', title: 'እንቆቅልሽ (Enkoklish)', storageKey: 'amharicAceEnkoklish' },
  { key: 'Mesalayawi', title: 'ምሳሌያዊ አባባል (Mesalayawi Ababal)', storageKey: 'amharicAceMesalayawiAbabal' },
];

const Chewata: React.FC = () => {
  const { currentUser } = useAuth();
  const isAdmin = currentUser?.email === 'admin@amharicace.com';

  const [activeTab, setActiveTab] = useState<Category>('Teret');
  const [content, setContent] = useState<{ [key in Category]: ChewataItem[] }>({
    Teret: [],
    Enkoklish: [],
    Mesalayawi: [],
  });
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  const [modalOpen, setModalOpen] = useState<Category | null>(null);
  const [newItem, setNewItem] = useState({ title: '', content: '' });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const loadedContent = categories.reduce((acc, category) => {
      try {
        const stored = localStorage.getItem(category.storageKey);
        // Seed with default data if local storage is empty
        if (!stored || JSON.parse(stored).length === 0) {
            acc[category.key] = CHEWATA_DATA[category.key];
            localStorage.setItem(category.storageKey, JSON.stringify(acc[category.key]));
        } else {
            acc[category.key] = JSON.parse(stored);
        }
      } catch (e) {
        console.error(`Failed to load ${category.key}`, e);
        acc[category.key] = CHEWATA_DATA[category.key]; // Fallback to default
      }
      return acc;
    }, {} as { [key in Category]: ChewataItem[] });
    setContent(loadedContent);
  }, []);

  const handleTabChange = (tab: Category) => {
    setActiveTab(tab);
    setOpenIndex(null); // Close any open items when switching tabs
  };

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleNext = () => {
    const currentList = content[activeTab];
    if (openIndex !== null && openIndex < currentList.length - 1) {
      setOpenIndex(openIndex + 1);
    } else {
      setOpenIndex(0); // Loop back to the first item
    }
  };

  const handleSave = () => {
    if (!newItem.title.trim() || !newItem.content.trim()) {
      setFormError('Title and content cannot be empty.');
      return;
    }
    if (modalOpen) {
      const updatedCategoryContent = [...content[modalOpen], newItem];
      const newContent = { ...content, [modalOpen]: updatedCategoryContent };
      setContent(newContent);
      localStorage.setItem(categories.find(c => c.key === modalOpen)!.storageKey, JSON.stringify(updatedCategoryContent));
      closeModal();
    }
  };

  const handleDelete = (category: Category, index: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
        const updatedCategoryContent = content[category].filter((_, i) => i !== index);
        const newContent = { ...content, [category]: updatedCategoryContent };
        setContent(newContent);
        localStorage.setItem(categories.find(c => c.key === category)!.storageKey, JSON.stringify(updatedCategoryContent));
        if (openIndex === index) {
            setOpenIndex(null);
        }
    }
  };

  const openModal = (category: Category) => {
    setModalOpen(category);
    setNewItem({ title: '', content: '' });
    setFormError('');
  };

  const closeModal = () => {
    setModalOpen(null);
  };
  
  const currentCategoryContent = content[activeTab];

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-green-400 neon-text mb-8">
        Chewata (ጨዋታ)
      </h1>

      <Card className="transition-all duration-300 hover:shadow-green-500/30">
        {/* Tabs */}
        <div className="flex flex-col sm:flex-row justify-center border-b-2 border-green-500/20 mb-6">
          {categories.map(({ key, title }) => (
            <button
              key={key}
              onClick={() => handleTabChange(key)}
              className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 text-base sm:text-lg font-semibold transition-all duration-300 relative focus:outline-none ${
                activeTab === key
                  ? 'text-green-300'
                  : 'text-gray-400 hover:text-green-400'
              }`}
            >
              {title}
              {activeTab === key && (
                <span className="absolute bottom-[-2px] left-0 right-0 h-1 bg-green-400 rounded-t-full shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="px-4 py-2">
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-amharic text-2xl font-bold text-gray-100 neon-text">{categories.find(c => c.key === activeTab)?.title}</h2>
                {isAdmin && (
                  <button
                    onClick={() => openModal(activeTab)}
                    className="flex items-center justify-center gap-2 py-2 px-4 font-semibold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 text-sm"
                  >
                    <PlusIcon className="w-5 h-5" />
                    Add {activeTab}
                  </button>
                )}
              </div>
              <div className="bg-black/30 p-2 rounded-lg min-h-[300px] space-y-3">
                {currentCategoryContent.length > 0 ? (
                  currentCategoryContent.map((item, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-md transition-colors hover:bg-gray-800/80 overflow-hidden group">
                       <button onClick={() => toggleItem(index)} className="w-full flex justify-between items-center p-4 text-left">
                           <h3 className="text-lg font-semibold text-gray-200">{item.title}</h3>
                           <div className="flex items-center">
                            {isAdmin && (
                                <button onClick={(e) => { e.stopPropagation(); handleDelete(activeTab, index); }} className="text-red-500 hover:text-red-400 mr-4 p-1 rounded-full opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100">
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                             )}
                            <ChevronDownIcon className={`w-6 h-6 text-green-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
                           </div>
                       </button>
                       <div className={`transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                          <div className="p-4 pt-0">
                            <div className="border-t border-gray-700/50 pt-4">
                                <p className="text-gray-300 whitespace-pre-wrap">{item.content}</p>
                                <div className="mt-4 flex justify-end">
                                    <button
                                    onClick={handleNext}
                                    className="py-1 px-4 font-semibold text-white bg-blue-600 rounded-lg shadow-md shadow-blue-500/30 hover:bg-blue-500 transition-all text-sm"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                          </div>
                       </div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-center h-full text-center py-10">
                    <p className="text-gray-500 italic">No content has been added to this section yet.</p>
                  </div>
                )}
              </div>
        </div>
      </Card>

      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg border-green-400">
            <h3 className="text-2xl font-bold mb-4 text-green-400 neon-text">Add to {modalOpen}</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-gray-300 font-semibold mb-2">Title</label>
                    <input
                        type="text"
                        value={newItem.title}
                        onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                        className="w-full p-2 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500"
                        placeholder="Enter the title"
                    />
                </div>
                <div>
                     <label className="block text-gray-300 font-semibold mb-2">Content</label>
                    <textarea
                        value={newItem.content}
                        onChange={(e) => setNewItem({...newItem, content: e.target.value})}
                        rows={6}
                        className="w-full p-2 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500"
                        placeholder={`Type the content here...`}
                    />
                </div>
            </div>
            {formError && <p className="text-red-500 mt-2">{formError}</p>}
            <div className="flex justify-end gap-4 mt-4">
              <button onClick={closeModal} className="bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-lg hover:bg-gray-600">Cancel</button>
              <button onClick={handleSave} className="py-2 px-4 font-bold text-white bg-green-600 rounded-lg shadow-md shadow-green-500/40 hover:bg-green-500">Save</button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Chewata;
