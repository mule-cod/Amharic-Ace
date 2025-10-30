
import React, { useState, useEffect } from 'react';
import { Page, User } from '../types';
import HamburgerIcon from './icons/HamburgerIcon';
import CloseIcon from './icons/CloseIcon';
import ShoppingCartIcon from './icons/ShoppingCartIcon';
import { useShoppingCart } from '../hooks/useShoppingCart';
import ShoppingCart from './ShoppingCart';
import ChevronDownIcon from './icons/ChevronDownIcon';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
  user: User;
  onLogout: () => void;
}

// New navigation structure that matches the app's features
const navLinks = [
  { name: 'Home', page: Page.Home },
  { 
    name: 'Learn', 
    dropdown: [
      { name: 'Fidel', page: Page.Alphabet },
      { name: 'Pronunciation Guide', page: Page.Pronunciation },
      { name: 'Words', page: Page.Vocabulary },
      { name: 'Phrases', page: Page.Phrases },
      { name: 'Paragraph Reading', page: Page.Reading },
      { name: 'Typing Practice', page: Page.Typing },
      { name: 'Alphabet Math', page: Page.AlphabetMath },
      { name: 'Interactive Quiz', page: Page.Quiz },
      { name: 'Videos', page: Page.VideoLessons },
    ] 
  },
  { name: 'AI Assistant', page: Page.Assistant },
  { 
    name: 'Explore', 
    dropdown: [
      { name: 'Cultural Hub', page: Page.Culture },
      { name: 'Chewata Corner', page: Page.Chewata },
      { name: 'Shop', page: Page.Shop },
    ] 
  },
  { name: 'Feedback', page: Page.Feedback },
];

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage, user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
  const { cartCount } = useShoppingCart();

  useEffect(() => {
    const isModalOpen = isMenuOpen || isCartOpen;
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isMenuOpen, isCartOpen]);

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setIsMenuOpen(false);
    setOpenMobileSubmenu(null);
  };
  
  // Component for Desktop Navigation Items
  const NavItem: React.FC<{item: typeof navLinks[0]}> = ({ item }) => {
    if ('dropdown' in item && item.dropdown) {
      const isDropdownOpen = openDropdown === item.name;
      return (
        <div 
          className="relative" 
          onMouseEnter={() => setOpenDropdown(item.name)} 
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-all duration-300 text-gray-300 hover:bg-green-500/10 hover:text-green-300 focus:outline-none focus:ring-2 focus:ring-green-400">
            {item.name}
            <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          <div 
             className={`absolute top-full left-0 mt-2 w-48 origin-top transition-all duration-300 ease-out ${isDropdownOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
          >
            <div className="bg-gray-900/80 backdrop-blur-lg border border-green-500/30 rounded-lg shadow-2xl shadow-green-500/20 overflow-hidden">
              <ul className="py-1">
                {item.dropdown.map(subItem => (
                  <li key={subItem.name}>
                    <button onClick={() => handleNavClick(subItem.page)} className="w-full text-left block px-4 py-2 text-sm text-gray-300 hover:bg-green-500/20 hover:text-green-300 transition-colors neon-text-hover">
                      {subItem.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if ('page' in item && item.page) {
      return (
        <button
          onClick={() => handleNavClick(item.page!)}
          className={`px-3 py-2 text-sm font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 ${
            currentPage === item.page
              ? 'bg-green-500/20 text-green-300 shadow-[0_0_10px_rgba(34,197,94,0.5)]'
              : 'text-gray-300 hover:bg-green-500/10 hover:text-green-300'
          }`}
        >
          {item.name}
        </button>
      );
    }
    
    return null;
  };
  
  // Component for Mobile Navigation Items
  const MobileNavItem: React.FC<{item: typeof navLinks[0]}> = ({ item }) => {
    if ('dropdown' in item && item.dropdown) {
      const isSubmenuOpen = openMobileSubmenu === item.name;
      return (
        <div>
           <button
            onClick={() => setOpenMobileSubmenu(isSubmenuOpen ? null : item.name)}
            className="w-full flex justify-between items-center text-left px-3 py-3 text-lg font-semibold rounded-md text-gray-300 hover:bg-green-500/10"
          >
            <span>{item.name}</span>
            <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isSubmenuOpen ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isSubmenuOpen ? 'max-h-96' : 'max-h-0'}`}>
             <ul className="pl-6 mt-1 space-y-1 border-l-2 border-green-500/20">
              {item.dropdown.map(subItem => (
                <li key={subItem.name}>
                   <button onClick={() => handleNavClick(subItem.page)} className="block w-full text-left px-3 py-2 text-md font-medium rounded-md text-gray-400 hover:bg-green-500/10 hover:text-gray-200">
                    {subItem.name}
                   </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    }
    
    if ('page' in item && item.page) {
       return (
         <button
            onClick={() => handleNavClick(item.page!)}
            className={`w-full text-left px-3 py-3 text-lg font-semibold rounded-md transition-colors duration-200 ${
              currentPage === item.page
                ? 'bg-green-500/20 text-green-300'
                : 'text-gray-300 hover:bg-green-500/10'
            }`}
          >
            {item.name}
          </button>
       );
    }
    
     return null;
  };

  return (
    <>
      <header className="bg-black/50 backdrop-blur-md sticky top-0 z-20 border-b border-green-500/20 shadow-lg shadow-green-500/10">
        <nav className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105"
            onClick={() => handleNavClick(Page.Home)}
          >
            <img src="https://picsum.photos/seed/ethiopia-logo/40/40" alt="Amharic Ace Logo" className="rounded-full mr-3 border-2 border-green-500/50" />
            <h1 className="text-2xl font-bold text-green-400 neon-text">Amharic Ace</h1>
          </div>
          
          {/* Desktop Navigation & User Actions */}
          <div className="hidden md:flex items-center gap-x-6">
              <ul className="flex items-center gap-1">
                  {navLinks.map((item) => (
                      <li key={item.name}><NavItem item={item} /></li>
                  ))}
              </ul>
              <div className="flex items-center gap-4">
                  <button onClick={() => setIsCartOpen(true)} className="relative p-2 rounded-full text-gray-300 hover:bg-green-500/10 transition-colors" aria-label="Open shopping cart">
                      <ShoppingCartIcon className="w-6 h-6" />
                      {cartCount > 0 && (
                          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-xs font-bold text-white shadow-md">
                              {cartCount}
                          </span>
                      )}
                  </button>
                  <span className="text-gray-300 hidden lg:inline">Welcome, <span className="font-semibold text-green-400">{user.name}</span>!</span>
                  <button
                      onClick={onLogout}
                      className="px-3 py-2 text-sm font-semibold rounded-md bg-pink-600 text-white hover:bg-pink-500 shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all duration-300"
                  >
                      Log Out
                  </button>
              </div>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 rounded-full text-gray-300 hover:bg-green-500/10" aria-label="Open shopping cart">
              <ShoppingCartIcon className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 rounded-md text-gray-300 hover:bg-green-500/10"
              aria-label="Open navigation menu"
            >
              <HamburgerIcon className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Side Drawer & Overlay */}
      <div 
        className={`fixed inset-0 z-30 transition-opacity duration-300 ease-in-out ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        ></div>
        <div 
          className={`relative z-10 w-4/5 max-w-xs h-full bg-gray-900 border-r border-green-500/20 shadow-2xl shadow-green-500/20 p-6 flex flex-col transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-green-400 neon-text">Navigation</h2>
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-md text-gray-300 hover:bg-green-500/10"
              aria-label="Close navigation menu"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex-grow">
            <ul className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <li key={item.name}><MobileNavItem item={item} /></li>
              ))}
            </ul>
          </nav>
          <div className="border-t pt-6 mt-6 border-green-500/20">
             <div className="flex justify-between items-center mb-4">
                <span className="text-gray-300">Welcome, <span className="font-semibold text-green-400">{user.name}</span>!</span>
            </div>
            <button
                onClick={onLogout}
                className="w-full px-3 py-3 text-sm font-semibold rounded-md bg-pink-600 text-white hover:bg-pink-500 shadow-lg shadow-pink-500/30 transition-all"
            >
                Log Out
            </button>
          </div>
        </div>
      </div>
      <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;