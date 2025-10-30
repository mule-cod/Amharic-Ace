import React from 'react';
import { CULTURAL_HUB_DATA } from '../constants';
import Card from './common/Card';

const CulturalHub: React.FC = () => {
    const culturalItems = Object.values(CULTURAL_HUB_DATA);

    return (
        <div>
            <Card className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Cultural Hub</h2>
                <p className="text-gray-300">Discover the rich and vibrant culture of Ethiopia.</p>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {culturalItems.map(item => (
                    <Card key={item.title} className="flex flex-col items-center text-center">
                        <div className="text-6xl mb-4">{item.icon}</div>
                        <h3 className="text-2xl font-bold text-green-400 neon-text mb-3">{item.title}</h3>
                        <p className="text-gray-300">{item.content}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default CulturalHub;
