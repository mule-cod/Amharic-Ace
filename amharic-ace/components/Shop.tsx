import React from 'react';
import { SHOP_PRODUCTS_DATA } from '../constants';
import Card from './common/Card';
import { useShoppingCart } from '../hooks/useShoppingCart';

const Shop: React.FC = () => {
    const { addToCart } = useShoppingCart();

    return (
        <div>
            <Card className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Amharic Ace Store</h2>
                <p className="text-gray-300">Enhance your learning journey with our curated products.</p>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {SHOP_PRODUCTS_DATA.map(product => (
                    <Card key={product.id} className="flex flex-col">
                        <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mb-4 border border-green-500/20" />
                        <div className="flex-grow">
                            <h3 className="text-xl font-bold text-green-400 neon-text">{product.name}</h3>
                            <p className="text-gray-400 my-2">{product.description}</p>
                        </div>
                        <div className="mt-4 flex justify-between items-center">
                            <p className="text-2xl font-bold text-white">${product.price.toFixed(2)}</p>
                            <button
                                onClick={() => addToCart(product)}
                                className="py-2 px-4 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Shop;
