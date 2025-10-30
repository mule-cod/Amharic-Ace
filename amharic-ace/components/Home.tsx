
import React from 'react';
import { Page } from '../types';
import Card from './common/Card';
import { VOCABULARY_DATA } from '../constants';
import { useAuth } from '../hooks/useAuth';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const progress = currentUser?.progress;

  const totalWords = React.useMemo(() => Object.values(VOCABULARY_DATA).flat().length, []);
  
  const learnedCount = progress?.learnedVocabulary.length ?? 0;

  const features = [
    { page: Page.Alphabet, title: "Explore the Fidel", description: "Discover the Amharic alphabet, character by character.", icon: '📜' },
    { page: Page.Pronunciation, title: "Pronunciation Guide", description: "Learn the key sounds of Amharic, including the unique ejectives.", icon: '🗣️' },
    { page: Page.Vocabulary, title: "Build Your Vocabulary", description: `Learn essential words. (${learnedCount}/${totalWords} learned)`, icon: '📖' },
    { page: Page.Phrases, title: "Master Common Phrases", description: "Practice conversational phrases for real-life situations.", icon: '💬' },
    { page: Page.Reading, title: "Paragraph Reading", description: "Improve your fluency by reading short paragraphs.", icon: '📚' },
    { page: Page.Typing, title: "Typing Practice", description: "Hone your Amharic keyboard skills and improve your speed.", icon: '⌨️' },
    { page: Page.AlphabetMath, title: "Alphabet Math", description: "A fun game to learn how characters combine to form words.", icon: '🧮' },
    { page: Page.Quiz, title: "Interactive Quiz", description: `Test your knowledge. High Score: ${progress?.highestQuizScore ?? 0}`, icon: '🏅' },
    { page: Page.VideoLessons, title: "Watch Video Lessons", description: "Learn from curated video content to enhance your skills.", icon: '🎬' },
    { page: Page.Assistant, title: "AI Assistant", description: "Ask questions and get help from our AI-powered chat assistant.", icon: '🤖' },
    { page: Page.Culture, title: "Cultural Hub", description: "Explore insights into Ethiopian traditions, food, and music.", icon: '✨' },
    { page: Page.Chewata, title: "Chewata Corner", description: "Explore fables, riddles, and proverbs from Ethiopian culture.", icon: '🎲' },
    { page: Page.Shop, title: "Amharic Ace Store", description: "Get learning materials and cultural merchandise.", icon: '🛍️' },
    { page: Page.Feedback, title: "Give Us Feedback", description: "Help us improve the app with your suggestions.", icon: '📝' },
  ];

  return (
    <div className="space-y-12">
      <Card
        className="text-center p-8 md:p-12 animate-glow-pulse"
      >
        <h2 
          className="text-4xl md:text-5xl font-bold text-white mb-3"
        >
          Welcome to <span className="text-green-400 neon-text">Amharic Ace!</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-300">Your journey to learning Amharic starts here.</p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature) => (
          <Card key={feature.page} onClick={() => onNavigate(feature.page)} className="text-center flex flex-col items-center justify-start h-full">
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold text-green-400 neon-text mb-2">{feature.title}</h3>
            <p className="text-gray-300">{feature.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Home;