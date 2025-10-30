import React, { useState } from 'react';
import Card from './common/Card';

const Feedback: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the data to a server
        console.log({ name, email, message });
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <Card className="max-w-xl mx-auto text-center p-8">
                <h2 className="text-3xl font-bold text-green-400 neon-text mb-4">Thank You!</h2>
                <p className="text-gray-300">Your feedback has been received. We appreciate you taking the time to help us improve.</p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 py-2 px-6 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 transition-all"
                >
                    Submit Another
                </button>
            </Card>
        );
    }

    return (
        <div>
            <Card className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-green-400 neon-text mb-2">Feedback</h2>
                <p className="text-gray-300">We'd love to hear your thoughts or suggestions!</p>
            </Card>

            <Card className="max-w-xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-gray-300 font-semibold mb-2">Name</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                            placeholder="Your Name"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-gray-300 font-semibold mb-2">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                            placeholder="your.email@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-gray-300 font-semibold mb-2">Message</label>
                        <textarea
                            id="message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows={5}
                            className="w-full px-4 py-3 text-white bg-gray-800/60 border-2 border-gray-700 rounded-lg placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                            placeholder="Your feedback here..."
                            required
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-3 font-bold text-white bg-green-600 rounded-lg shadow-lg shadow-green-500/40 hover:bg-green-500 hover:shadow-green-500/60 transition-all duration-300 transform hover:scale-105"
                    >
                        Submit Feedback
                    </button>
                </form>
            </Card>
        </div>
    );
};

export default Feedback;
