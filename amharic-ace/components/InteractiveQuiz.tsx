import React, { useState, useEffect } from 'react';
import { QUIZ_QUESTIONS } from '../constants';
import { QuizQuestion } from '../types';
import Card from './common/Card';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import SpeakerIcon from './icons/SpeakerIcon';
import { useAuth } from '../hooks/useAuth';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';
import CloseIcon from './icons/CloseIcon';

const USER_QUESTIONS_STORAGE_KEY = 'amharicAceUserQuestions';

const InteractiveQuiz: React.FC = () => {
  const [allQuestions, setAllQuestions] = useState<QuizQuestion[]>([]);
  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [quizState, setQuizState] = useState<'start' | 'playing' | 'finished'>('start');
  const [isAnswered, setIsAnswered] = useState(false);
  const [totalAttempted, setTotalAttempted] = useState(0);

  const { playAudio, isPlaying, isLoading, error } = useAudioPlayer();
  const { currentUser, updateQuizScore } = useAuth();
  const progress = currentUser?.progress;

  const isAdmin = currentUser?.email === 'admin@amharicace.com';
  
  // State for Admin Modals
  const [modal, setModal] = useState<'add' | 'manage' | null>(null);
  
  // State for Add Question Form
  const [newQuestionData, setNewQuestionData] = useState({
      question: '', options: ['', '', '', ''], answer: '',
      type: 'text' as 'text' | 'audio', question_audio_text: ''
  });
  const [formError, setFormError] = useState<string | null>(null);
  
  // State for Manage Questions
  const [userQuestions, setUserQuestions] = useState<QuizQuestion[]>([]);

  const loadQuestions = () => {
    let loadedUserQuestions: QuizQuestion[] = [];
    try {
        const storedQuestions = localStorage.getItem(USER_QUESTIONS_STORAGE_KEY);
        loadedUserQuestions = storedQuestions ? JSON.parse(storedQuestions) : [];
    } catch (error) {
        console.error("Failed to load user questions from local storage", error);
    }
    setUserQuestions(loadedUserQuestions);
    const combinedQuestions = [...QUIZ_QUESTIONS, ...loadedUserQuestions];
    setAllQuestions(combinedQuestions);
    setShuffledQuestions([...combinedQuestions].sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  useEffect(() => {
    if (quizState === 'finished') {
      updateQuizScore(score);
    }
  }, [quizState, score, updateQuizScore]);

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion.answer) {
      setScore(s => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedOption(null);
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      setTotalAttempted(shuffledQuestions.length);
      setQuizState('finished');
    }
  };

  const handleFinishEarly = () => {
    const attemptedCount = isAnswered ? currentQuestionIndex + 1 : currentQuestionIndex;
    setTotalAttempted(attemptedCount > 0 ? attemptedCount : 1);
    setQuizState('finished');
  };

  const handleRestartQuiz = () => {
    setShuffledQuestions([...allQuestions].sort(() => Math.random() - 0.5));
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizState('start');
    setIsAnswered(false);
    setTotalAttempted(0);
  };

  // Admin Functions
  const handleAddQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newQuestionData.question.trim() || newQuestionData.options.some(opt => !opt.trim()) || !newQuestionData.answer.trim()) {
        setFormError('Please fill out the question and all four options.'); return;
    }
    if (!newQuestionData.options.includes(newQuestionData.answer)) {
        setFormError('The correct answer must be one of the options.'); return;
    }
    if (newQuestionData.type === 'audio' && !newQuestionData.question_audio_text?.trim()) {
        setFormError('Please provide the text for the audio question.'); return;
    }

    const questionToAdd: QuizQuestion = {
        question: newQuestionData.question, options: newQuestionData.options, answer: newQuestionData.answer,
        type: newQuestionData.type, ...(newQuestionData.type === 'audio' && { question_audio_text: newQuestionData.question_audio_text })
    };
    
    const updatedUserQuestions = [...userQuestions, questionToAdd];
    localStorage.setItem(USER_QUESTIONS_STORAGE_KEY, JSON.stringify(updatedUserQuestions));
    loadQuestions();
    
    setModal(null);
    setNewQuestionData({ question: '', options: ['', '', '', ''], answer: '', type: 'text', question_audio_text: '' });
  };

  const handleDeleteQuestion = (indexToDelete: number) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
        const updatedUserQuestions = userQuestions.filter((_, index) => index !== indexToDelete);
        localStorage.setItem(USER_QUESTIONS_STORAGE_KEY, JSON.stringify(updatedUserQuestions));
        loadQuestions();
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const updatedOptions = [...newQuestionData.options];
    updatedOptions[index] = value;
    setNewQuestionData(prev => ({ ...prev, options: updatedOptions }));
  };

  const getButtonClass = (option: string) => {
    const baseClass = 'border-2 transition-all duration-300 font-semibold';
    if (!isAnswered) return `${baseClass} bg-gray-800/60 border-gray-700 hover:border-green-500 hover:bg-green-500/10`;
    if (option === currentQuestion.answer) return `${baseClass} bg-green-500/20 text-green-300 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]`;
    if (option === selectedOption) return `${baseClass} bg-red-500/20 text-red-300 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]`;
    return `${baseClass} bg-gray-800/40 border-gray-700 opacity-60`;
  };
  
  if (quizState === 'start') {
    return (
        <Card className="text-center max-w-lg mx-auto p-8">
            <h2 className="text-4xl font-bold mb-3 text-green-400 neon-text">Test Your Knowledge</h2>
            <p className="text-lg text-gray-300 mb-8">Ready to challenge yourself? You can end the quiz at any time.</p>
            <button
                onClick={() => setQuizState('playing')}
                className="w-full py-4 mb-4 font-bold text-xl text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105"
            >
                Start Quiz
            </button>
            {isAdmin && (
                <div className="mt-4 flex flex-col sm:flex-row gap-4">
                    <button onClick={() => setModal('add')} className="flex-1 flex items-center justify-center gap-2 py-3 font-semibold text-white bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30 hover:bg-blue-500 transition-all">
                        Add Question
                    </button>
                    <button onClick={() => setModal('manage')} className="flex-1 flex items-center justify-center gap-2 py-3 font-semibold text-white bg-purple-600 rounded-lg shadow-lg shadow-purple-500/30 hover:bg-purple-500 transition-all">
                        Manage Questions
                    </button>
                </div>
            )}
        </Card>
    );
  }

  if (quizState === 'finished') {
    return (
      <Card className="text-center max-w-lg mx-auto p-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-100 neon-text">Quiz Complete!</h2>
        <p className="text-xl mb-2 text-gray-300">Your score: <span className="font-bold text-green-400">{score}</span> / {totalAttempted}</p>
        <p className="text-lg mb-6 text-gray-300">High Score: <span className="font-bold text-yellow-400">{progress?.highestQuizScore ?? 0}</span></p>
        <button
          onClick={handleRestartQuiz}
          className="w-full py-3 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105"
        >
          Try Again
        </button>
      </Card>
    );
  }

  if (shuffledQuestions.length === 0 || !currentQuestion) {
    return <Card>Loading quiz...</Card>;
  }

  return (
    <>
      <Card className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-gray-400">Question {currentQuestionIndex + 1} of {shuffledQuestions.length}</p>
              <button onClick={handleFinishEarly} className="text-sm px-3 py-1 font-semibold rounded-full bg-pink-600 text-white hover:bg-pink-500 shadow-md shadow-pink-500/30 transition-all duration-300">
                  End Quiz
              </button>
          </div>
          <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-semibold my-2 flex-1 text-gray-100">{currentQuestion.question}</h2>
              {currentQuestion.type === 'audio' && currentQuestion.question_audio_text && (
                  <button onClick={() => playAudio(currentQuestion.question_audio_text!)} className="p-3 rounded-full hover:bg-green-500/10 transition-colors" aria-label="Play question audio" disabled={isLoading || isPlaying}>
                      <SpeakerIcon isLoading={isLoading} isPlaying={isPlaying} className="w-8 h-8 text-blue-400" />
                  </button>
              )}
          </div>
          {error && <p className="text-red-500 mt-1">{error}</p>}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuestion.options.map(option => (
            <button key={option} onClick={() => handleOptionSelect(option)} disabled={isAnswered} className={`w-full text-center p-4 rounded-lg ${getButtonClass(option)} ${isAnswered ? 'cursor-not-allowed' : ''} ${/^[a-zA-Z0-9\s?.,'-]+$/.test(option) ? 'text-gray-200' : 'font-amharic text-2xl'}`}>
              {option}
            </button>
          ))}
        </div>

        {isAnswered && (
          <div className="mt-6 text-center">
              {selectedOption === currentQuestion.answer ? (
                  <p className="text-green-400 font-bold text-lg">Correct!</p>
              ) : (
                  <p className="text-red-400 font-bold text-lg">Incorrect. The answer is: <span className="font-amharic">{currentQuestion.answer}</span></p>
              )}
              <button onClick={handleNextQuestion} className="mt-4 w-full py-3 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105">
                  {currentQuestionIndex < shuffledQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </button>
          </div>
        )}
      </Card>
      
      {/* Admin Modals */}
      {isAdmin && modal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            {modal === 'add' ? (
                <Card className="w-full max-w-2xl border-green-400">
                    <h3 className="text-2xl font-bold mb-4 text-green-400 neon-text">Add New Quiz Question</h3>
                    <form onSubmit={handleAddQuestionSubmit} className="space-y-4 max-h-[80vh] overflow-y-auto pr-2">
                        <div>
                            <label className="block text-gray-300 font-semibold mb-2">Question Text</label>
                            <input type="text" value={newQuestionData.question} onChange={(e) => setNewQuestionData({...newQuestionData, question: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500" placeholder="e.g., What is 'water'?" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[0, 1, 2, 3].map(i => (
                                <div key={i}><label className="block text-gray-300 font-semibold mb-2">Option {i + 1}</label><input type="text" value={newQuestionData.options[i]} onChange={(e) => handleOptionChange(i, e.target.value)} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500" /></div>
                            ))}
                        </div>
                        <div><label className="block text-gray-300 font-semibold mb-2">Correct Answer</label><select value={newQuestionData.answer} onChange={(e) => setNewQuestionData({...newQuestionData, answer: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-green-500"><option value="" disabled>Select the correct option</option>{newQuestionData.options.filter(opt => opt.trim()).map(opt => <option key={opt} value={opt}>{opt}</option>)}</select></div>
                        <div><label className="block text-gray-300 font-semibold mb-2">Question Type</label><div className="flex gap-4"><label className="flex items-center"><input type="radio" name="type" value="text" checked={newQuestionData.type === 'text'} onChange={() => setNewQuestionData({...newQuestionData, type: 'text'})} className="mr-2" /> Text</label><label className="flex items-center"><input type="radio" name="type" value="audio" checked={newQuestionData.type === 'audio'} onChange={() => setNewQuestionData({...newQuestionData, type: 'audio'})} className="mr-2" /> Audio</label></div></div>
                        {newQuestionData.type === 'audio' && (<div><label className="block text-gray-300 font-semibold mb-2">Text for Audio</label><input type="text" value={newQuestionData.question_audio_text} onChange={(e) => setNewQuestionData({...newQuestionData, question_audio_text: e.target.value})} className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg" /></div>)}
                        {formError && <p className="text-red-500">{formError}</p>}
                        <div className="flex justify-end gap-4 pt-2"><button type="button" onClick={() => setModal(null)} className="bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-lg hover:bg-gray-600">Cancel</button><button type="submit" className="py-2 px-4 font-bold text-white bg-green-600 rounded-lg">Add</button></div>
                    </form>
                </Card>
            ) : (
                <Card className="w-full max-w-3xl border-purple-400">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-2xl font-bold text-purple-300 neon-text">Manage Custom Questions</h3>
                        <button onClick={() => setModal(null)} className="p-2 rounded-md hover:bg-gray-700"><CloseIcon/></button>
                    </div>
                    <div className="max-h-[70vh] overflow-y-auto pr-2 space-y-3">
                        {userQuestions.length > 0 ? userQuestions.map((q, index) => (
                            <div key={index} className="bg-gray-800/50 p-3 rounded-lg flex justify-between items-start">
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-200">{q.question}</p>
                                    <p className="text-sm text-gray-400 mt-1">Answer: <span className="font-amharic">{q.answer}</span></p>
                                </div>
                                <button onClick={() => handleDeleteQuestion(index)} className="ml-4 p-2 text-red-500 hover:bg-red-500/10 rounded-full"><TrashIcon className="w-5 h-5"/></button>
                            </div>
                        )) : <p className="text-center text-gray-500">No custom questions added yet.</p>}
                    </div>
                </Card>
            )}
        </div>
      )}
    </>
  );
};

export default InteractiveQuiz;
