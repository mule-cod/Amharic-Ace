
export enum Page {
  Home = 'Home',
  Alphabet = 'Fidel',
  Vocabulary = 'Words',
  Phrases = 'Phrases',
  VideoLessons = 'Videos',
  Reading = 'Reading',
  AlphabetMath = 'Alphabet Math',
  Typing = 'Typing',
  Pronunciation = 'Pronunciation',
  Quiz = 'Quiz',
  Shop = 'Shop',
  Feedback = 'Feedback',
  Culture = 'Culture',
  Assistant = 'Assistant',
  Chewata = 'Chewata Corner',
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
  type: 'text' | 'audio';
  question_audio_text?: string;
}

export interface AlphabetCharacter {
  char: string;
  transliteration: string;
}

export interface VocabularyWord {
  amharic: string;
  transliteration: string;
  english: string;
}

export interface Phrase {
  amharic: string;
  transliteration: string;
  english: string;
}

export interface Paragraph {
  title: string;
  amharic_text: string;
  english_translation: string;
}

export interface AlphabetMathProblem {
  parts: string[];
  answer: string;
}

export interface VideoLesson {
  title: string;
  description: string;
  videoId: string;
}

export interface Progress {
  learnedVocabulary: string[];
  highestQuizScore: number;
}

export interface User {
  name: string;
  email: string;
  password: string; // Note: In a real app, never store plain text passwords.
  progress: Progress;
  customData?: {
    vocabulary: VocabularyWord[];
    phrases: Phrase[];
    videos: VideoLesson[];
  }
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
// FIX: Add missing ChewataItem type definition.
export interface ChewataItem {
  title: string;
  content: string;
}