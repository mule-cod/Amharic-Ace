import React from 'react';
import EmailIcon from './icons/EmailIcon';
import TwitterIcon from './icons/TwitterIcon';
import GithubIcon from './icons/GithubIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/50 backdrop-blur-md mt-auto border-t border-green-500/20 shadow-[0_-10px_30px_-15px_rgba(34,197,94,0.2)]">
      <div className="container mx-auto px-4 md:px-8 py-8 text-gray-400">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-8 text-center md:text-left">
          {/* About Us Section */}
          <div className="max-w-md">
            <h3 className="text-lg font-bold text-green-400 neon-text mb-3">About Amharic Ace</h3>
            <p className="text-sm">
              Your modern, fun, and interactive portal to mastering the Amharic language. Built with passion and powered by cutting-edge technology to bring the beauty of Ethiopian culture to the world.
            </p>
          </div>
          
          {/* Contact & Socials */}
          <div>
            <h3 className="text-lg font-bold text-green-400 neon-text mb-3">Contact Us</h3>
            <div className="flex justify-center md:justify-start items-center space-x-4">
              <a href="mailto:contact@amharicace.com" aria-label="Email" className="transition-transform hover:scale-110 hover:text-green-300 filter hover:drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">
                <EmailIcon className="w-6 h-6" />
              </a>
              <a href="#" aria-label="Twitter" className="transition-transform hover:scale-110 hover:text-green-300 filter hover:drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">
                <TwitterIcon className="w-6 h-6" />
              </a>
              <a href="#" aria-label="GitHub" className="transition-transform hover:scale-110 hover:text-green-300 filter hover:drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">
                <GithubIcon className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-green-500/20 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Amharic Ace. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;