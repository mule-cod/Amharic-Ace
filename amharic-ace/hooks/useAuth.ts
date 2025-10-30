import React, { createContext, useState, useContext, useEffect, useMemo, useCallback } from 'react';
import { User, VocabularyWord, Phrase, VideoLesson } from '../types';

const USERS_KEY = 'amharicAceUsers';
const CURRENT_USER_KEY = 'amharicAceCurrentUser';
const LAST_LOGGED_IN_EMAIL_KEY = 'lastLoggedInEmail';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string, rememberMe: boolean) => boolean;
  logout: () => void;
  signup: (name: string, email: string, password: string) => { success: boolean, message: string };
  markWordAsLearned: (wordAmharic: string) => void;
  // FIX: Add updateQuizScore to the context type.
  updateQuizScore: (newScore: number) => void;
  addCustomWord: (word: VocabularyWord) => void;
  deleteCustomWord: (wordAmharic: string) => void;
  addCustomPhrase: (phrase: Phrase) => void;
  deleteCustomPhrase: (phraseAmharic: string) => void;
  addCustomVideo: (video: VideoLesson) => void;
  deleteCustomVideo: (videoId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const loadUsers = (): User[] => {
  try {
    const item = window.localStorage.getItem(USERS_KEY);
    if (!item) return [];
    
    const users = JSON.parse(item) as User[];
    // Migration for older user objects
    return users.map(user => {
        if (!user.customData) {
            user.customData = { vocabulary: [], phrases: [], videos: [] };
        }
        return user;
    });
  } catch (error) {
    return [];
  }
};

const loadCurrentUser = (): User | null => {
    try {
        const item = window.localStorage.getItem(CURRENT_USER_KEY);
        if (!item) return null;

        const user = JSON.parse(item) as User;
        // Migration for older user objects
        if (user && !user.customData) {
            user.customData = { vocabulary: [], phrases: [], videos: [] };
        }
        return user;
    } catch (error) {
        return null;
    }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(loadUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(loadCurrentUser);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error("Failed to save users to localStorage", error);
    }
  }, [users]);

  useEffect(() => {
    try {
        if (currentUser) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
        } else {
            localStorage.removeItem(CURRENT_USER_KEY);
        }
    } catch (error) {
        console.error("Failed to save current user to localStorage", error);
    }
  }, [currentUser]);

  const signup = useCallback((name: string, email: string, password: string) => {
    if (users.find(user => user.email === email)) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const newUser: User = {
      name,
      email,
      password, // In a real app, this should be hashed
      // FIX: Initialize highestQuizScore for new users.
      progress: { learnedVocabulary: [], highestQuizScore: 0 },
      customData: {
        vocabulary: [],
        phrases: [],
        videos: [],
      },
    };
    setUsers(prevUsers => [...prevUsers, newUser]);
    setCurrentUser(newUser);
    return { success: true, message: 'Account created successfully!' };
  }, [users]);
  
  const login = useCallback((email: string, password: string, rememberMe: boolean) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      if (rememberMe) {
        localStorage.setItem(LAST_LOGGED_IN_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(LAST_LOGGED_IN_EMAIL_KEY);
      }
      return true;
    }
    return false;
  }, [users]);
  
  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const updateUserInList = (updatedUser: User) => {
     setUsers(prevUsers => prevUsers.map(u => u.email === updatedUser.email ? updatedUser : u));
  };
  
  const markWordAsLearned = useCallback((wordAmharic: string) => {
    if (!currentUser) return;

    setCurrentUser(prevUser => {
        if (!prevUser || prevUser.progress.learnedVocabulary.includes(wordAmharic)) {
            return prevUser;
        }
        const updatedUser = {
            ...prevUser,
            progress: {
                ...prevUser.progress,
                learnedVocabulary: [...prevUser.progress.learnedVocabulary, wordAmharic]
            }
        };
        updateUserInList(updatedUser);
        return updatedUser;
    });
  }, [currentUser]);

  // FIX: Implement updateQuizScore to save the user's highest score.
  const updateQuizScore = useCallback((newScore: number) => {
    if (!currentUser) return;
    
    setCurrentUser(prevUser => {
        if (!prevUser || newScore <= (prevUser.progress.highestQuizScore ?? 0)) {
            return prevUser;
        }
        const updatedUser = {
            ...prevUser,
            progress: {
                ...prevUser.progress,
                highestQuizScore: newScore
            }
        };
        updateUserInList(updatedUser);
        return updatedUser;
    });
  }, [currentUser]);

  const addCustomWord = useCallback((word: VocabularyWord) => {
    if (!currentUser) return;
    setCurrentUser(prevUser => {
        if (!prevUser) return prevUser;
        const updatedUser = {
            ...prevUser,
            customData: {
                ...(prevUser.customData ?? { vocabulary: [], phrases: [], videos: [] }),
                vocabulary: [...(prevUser.customData?.vocabulary ?? []), word]
            }
        };
        updateUserInList(updatedUser);
        return updatedUser;
    });
  }, [currentUser]);

  const deleteCustomWord = useCallback((wordAmharic: string) => {
    if (!currentUser) return;
    setCurrentUser(prevUser => {
        if (!prevUser) return prevUser;
        const updatedUser = {
            ...prevUser,
            customData: {
                ...(prevUser.customData ?? { vocabulary: [], phrases: [], videos: [] }),
                vocabulary: prevUser.customData?.vocabulary?.filter(w => w.amharic !== wordAmharic) ?? []
            }
        };
        updateUserInList(updatedUser);
        return updatedUser;
    });
  }, [currentUser]);

  const addCustomPhrase = useCallback((phrase: Phrase) => {
    if (!currentUser) return;
    setCurrentUser(prevUser => {
        if (!prevUser) return prevUser;
        const updatedUser = {
            ...prevUser,
            customData: {
                ...(prevUser.customData ?? { vocabulary: [], phrases: [], videos: [] }),
                phrases: [...(prevUser.customData?.phrases ?? []), phrase]
            }
        };
        updateUserInList(updatedUser);
        return updatedUser;
    });
  }, [currentUser]);

  const deleteCustomPhrase = useCallback((phraseAmharic: string) => {
    if (!currentUser) return;
    setCurrentUser(prevUser => {
        if (!prevUser) return prevUser;
        const updatedUser = {
            ...prevUser,
            customData: {
                ...(prevUser.customData ?? { vocabulary: [], phrases: [], videos: [] }),
                phrases: prevUser.customData?.phrases?.filter(p => p.amharic !== phraseAmharic) ?? []
            }
        };
        updateUserInList(updatedUser);
        return updatedUser;
    });
  }, [currentUser]);

  const addCustomVideo = useCallback((video: VideoLesson) => {
    if (!currentUser) return;
    setCurrentUser(prevUser => {
        if (!prevUser) return prevUser;
        const updatedUser = {
            ...prevUser,
            customData: {
                ...(prevUser.customData ?? { vocabulary: [], phrases: [], videos: [] }),
                videos: [...(prevUser.customData?.videos ?? []), video]
            }
        };
        updateUserInList(updatedUser);
        return updatedUser;
    });
  }, [currentUser]);

  const deleteCustomVideo = useCallback((videoId: string) => {
    if (!currentUser) return;
    setCurrentUser(prevUser => {
        if (!prevUser) return prevUser;
        const updatedUser = {
            ...prevUser,
            customData: {
                ...(prevUser.customData ?? { vocabulary: [], phrases: [], videos: [] }),
                videos: prevUser.customData?.videos?.filter(v => v.videoId !== videoId) ?? []
            }
        };
        updateUserInList(updatedUser);
        return updatedUser;
    });
  }, [currentUser]);


  const value = useMemo(() => ({ currentUser, login, logout, signup, markWordAsLearned, updateQuizScore, addCustomWord, deleteCustomWord, addCustomPhrase, deleteCustomPhrase, addCustomVideo, deleteCustomVideo }), [currentUser, login, logout, signup, markWordAsLearned, updateQuizScore, addCustomWord, deleteCustomWord, addCustomPhrase, deleteCustomPhrase, addCustomVideo, deleteCustomVideo]);

  return React.createElement(AuthContext.Provider, { value }, children);
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};