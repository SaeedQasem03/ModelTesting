import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SystemPromptStep = ({ onNext, onBack }) => {
    const [systemPrompt, setSystemPrompt] = useState('');

    const handleNext = () => {
        if (systemPrompt.trim()) {
            onNext(systemPrompt);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card max-w-2xl mx-auto"
        >
            <h2 className="text-3xl mb-6 heading-gradient">System Prompt</h2>

            <div className="mb-8">
                <label className="block text-sm font-medium text-gray-400 mb-2">
                    Define the behavior for both models
                </label>
                <textarea
                    value={systemPrompt}
                    onChange={(e) => setSystemPrompt(e.target.value)}
                    className="w-full h-48 resize-none"
                    placeholder="You are a helpful assistant..."
                />
            </div>

            <div className="flex justify-between">
                <button onClick={onBack} className="btn-secondary">
                    Back
                </button>
                <button
                    onClick={handleNext}
                    className="btn-primary"
                    disabled={!systemPrompt.trim()}
                >
                    Start Session
                </button>
            </div>
        </motion.div>
    );
};

export default SystemPromptStep;
