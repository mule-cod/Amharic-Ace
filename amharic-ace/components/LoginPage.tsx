import React, { useState, useEffect } from 'react';
import WavingHandIcon from './icons/WavingHandIcon';
import { useAuth } from '../hooks/useAuth';
import EyeIcon from './icons/EyeIcon';
import EyeSlashIcon from './icons/EyeSlashIcon';

const LoginPage: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForgotPassAnimation, setShowForgotPassAnimation] = useState(false);
  const { login, signup } = useAuth();
  
  useEffect(() => {
    const savedEmail = localStorage.getItem('lastLoggedInEmail');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    } else {
      setRememberMe(false);
    }
  }, []);

  useEffect(() => {
    let timerId: number | undefined;
    if (showForgotPassAnimation) {
      timerId = window.setTimeout(() => {
        setShowForgotPassAnimation(false);
      }, 4000);
    }
    return () => clearTimeout(timerId);
  }, [showForgotPassAnimation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isSignUp) {
      const result = signup(name, email, password);
      if (!result.success) {
        setError(result.message);
      }
    } else {
      const success = login(email, password, rememberMe);
      if (!success) {
        setError('Invalid email or password.');
      }
    }
  };
  
  const handleForgotPassword = () => {
    setShowForgotPassAnimation(true);
  };
  
  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError(null);
    setName('');
    // Keep email when switching from signup to login if it was already filled
    // setEmail(''); 
    setPassword('');
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden animate-background-pan text-gray-200">
      <div className="flex-grow"></div>
      <div className="w-full max-w-sm">
        <div className="relative z-10 p-8 space-y-6 bg-black/40 backdrop-blur-sm rounded-2xl border animate-border-glow">
          
          {showForgotPassAnimation ? (
            <div className="flex flex-col items-center justify-center h-[340px]">
              <WavingHandIcon className="w-32 h-32" />
            </div>
          ) : (
            <>
              <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-100">
                  {isSignUp ? 'Create Account' : 'Welcome Back'}
                </h1>
              </div>
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                {isSignUp && (
                  <div>
                    <label htmlFor="name" className="sr-only">Name</label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 text-white bg-gray-900/60 border border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                )}
                <div>
                  <label htmlFor="email" className="sr-only">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-white bg-gray-900/60 border border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                    placeholder="Email Address"
                    required
                  />
                </div>
                <div className="relative">
                  <label htmlFor="password" className="sr-only">Password</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 text-white bg-gray-900/60 border border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 pr-10"
                    placeholder="Password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-gray-200"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                  </button>
                </div>
                
                {!isSignUp && (
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-600 rounded bg-gray-800"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                      Remember me
                    </label>
                  </div>
                )}

                {error && <p className="text-sm text-red-400 text-center">{error}</p>}
  
                <button
                  type="submit"
                  className="w-full py-3 font-bold text-white bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
                >
                  {isSignUp ? 'SIGN UP' : 'LOG IN'}
                </button>
              </form>
              
              <div className="text-center text-sm text-gray-400">
                {isSignUp ? (
                   <p>Already have an account? <button type="button" onClick={toggleMode} className="font-semibold text-blue-400 hover:underline">Log In</button></p>
                ) : (
                   <p>Don't have an account? <button type="button" onClick={toggleMode} className="font-semibold text-blue-400 hover:underline">Sign Up</button></p>
                )}
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="mt-2 text-gray-400 hover:text-blue-400 hover:underline transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      
      <div className="flex-grow"></div>
    </div>
  );
};

export default LoginPage;
