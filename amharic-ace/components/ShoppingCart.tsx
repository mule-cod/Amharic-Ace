import React from 'react';
import { useShoppingCart } from '../hooks/useShoppingCart';
import CloseIcon from './icons/CloseIcon';

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useShoppingCart();

  return (
    <div className={`fixed inset-0 z-40 transition-opacity duration-300 ease-in-out md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={onClose}
        aria-hidden="true"
      ></div>
      
      {/* Drawer */}
      <div 
        className={`relative z-10 w-4/5 max-w-md h-full ml-auto bg-gray-900 border-l border-green-500/20 shadow-2xl shadow-green-500/20 p-6 flex flex-col transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-green-400 neon-text">Your Cart</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-md text-gray-300 hover:bg-green-500/10"
            aria-label="Close shopping cart"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>
        
        {cartItems.length === 0 ? (
          <div className="flex-grow flex items-center justify-center">
            <p className="text-gray-400">Your cart is empty.</p>
          </div>
        ) : (
          <div className="flex-grow overflow-y-auto pr-2 -mr-2">
            <ul className="space-y-4">
              {cartItems.map(item => (
                <li key={item.id} className="flex items-start gap-4 p-3 bg-gray-800/50 rounded-lg">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-md object-cover border border-green-500/20" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-200">{item.name}</h3>
                    <p className="text-green-400 font-bold">${item.price.toFixed(2)}</p>
                    <div className="flex items-center mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-0.5 border border-gray-600 rounded-md">-</button>
                      <span className="px-3">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-0.5 border border-gray-600 rounded-md">+</button>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-400" aria-label={`Remove ${item.name}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="border-t pt-6 mt-6 border-green-500/20">
            <div className="flex justify-between items-center mb-4 font-bold text-lg">
                <span className="text-gray-300">Subtotal:</span>
                <span className="text-green-400">${totalPrice.toFixed(2)}</span>
            </div>
            <button
                disabled={cartItems.length === 0}
                className="w-full py-3 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 transition-all disabled:bg-gray-600 disabled:shadow-none disabled:cursor-not-allowed"
            >
                Proceed to Checkout
            </button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
