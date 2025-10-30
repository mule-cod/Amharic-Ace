
import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import AlphabetExplorer from './components/AlphabetExplorer';
import VocabularyBuilder from './components/VocabularyBuilder';
import Phrasebook from './components/Phrasebook';
import Footer from './components/Footer';
import { Page } from './types';
import VideoLessons from './components/VideoLessons';
import LoginPage from './components/LoginPage';
import Shop from './components/Shop';
import Feedback from './components/Feedback';
import CulturalHub from './components/CulturalHub';
import { CartProvider } from './hooks/useShoppingCart';
import ChatBot from './components/ChatBot';
import { useAuth } from './hooks/useAuth';
import TypingPractice from './components/TypingPractice';
import ParagraphReading from './components/ParagraphReading';
import AlphabetMath from './components/AlphabetMath';
import InteractiveQuiz from './components/InteractiveQuiz';
import PronunciationGuide from './components/PronunciationGuide';
import Chewata from './components/Chewata';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setCurrentPage(Page.Home);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Alphabet:
        return <AlphabetExplorer />;
      case Page.Vocabulary:
        return <VocabularyBuilder />;
      case Page.Phrases:
        return <Phrasebook />;
      case Page.VideoLessons:
        return <VideoLessons />;
      case Page.Reading:
        return <ParagraphReading />;
      case Page.AlphabetMath:
        return <AlphabetMath />;
      case Page.Typing:
        return <TypingPractice />;
      case Page.Pronunciation:
        return <PronunciationGuide />;
      case Page.Quiz:
        return <InteractiveQuiz />;
      case Page.Shop:
        return <Shop />;
      case Page.Feedback:
        return <Feedback />;
      case Page.Culture:
        return <CulturalHub />;
      case Page.Chewata:
        return <Chewata />;
      case Page.Assistant:
        return <ChatBot />;
      case Page.Home:
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  if (!currentUser) {
    return <LoginPage />;
  }

  return (
    <CartProvider>
      <div className="relative bg-gray-900 min-h-screen flex flex-col text-gray-200">
        <div className="absolute inset-0 animate-light-sweep z-0"></div>
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header 
            onNavigate={setCurrentPage} 
            currentPage={currentPage} 
            user={currentUser}
            onLogout={handleLogout}
          />
          <main className="flex-grow container mx-auto p-4 md:p-8">
            {renderPage()}
          </main>
          <Footer />
        </div>
      </div>
    </CartProvider>
  );
};

export default App;