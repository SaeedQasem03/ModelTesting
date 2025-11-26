import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SetupStep = ({ onNext }) => {
    const [taskType, setTaskType] = useState('continuation');
    const [genre, setGenre] = useState('code');
    const [customGenre, setCustomGenre] = useState('');

    const handleNext = () => {
        const finalGenre = genre === 'other' ? customGenre : genre;
        onNext({ taskType, genre: finalGenre });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card max-w-2xl mx-auto"
        >
            <h2 className="text-3xl mb-6 heading-gradient">Session Setup</h2>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-400 mb-2">Task Type</label>
                <select
                    value={taskType}
                    onChange={(e) => setTaskType(e.target.value)}
                    className="w-full"
                >
                    <option value="continuation">Task Continuation</option>
                    <option value="correction">Course Correction</option>
                    <option value="instructional">Instructional</option>
                </select>
            </div>

            <div className="mb-8">
                <label className="block text-sm font-medium text-gray-400 mb-2">Genre</label>
                <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="w-full mb-2"
                >
                    <option value="code">Code Generation</option>
                    <option value="informational">Informational</option>
                    <option value="conversation">Normal Conversation</option>
                    <option value="other">Other</option>
                </select>

                {genre === 'other' && (
                    <input
                        type="text"
                        placeholder="Enter custom genre"
                        value={customGenre}
                        onChange={(e) => setCustomGenre(e.target.value)}
                        className="w-full mt-2"
                    />
                )}
            </div>

            <div className="flex justify-end">
                <button onClick={handleNext} className="btn-primary">
                    Next Step
                </button>
            </div>
        </motion.div>
    );
};

export default SetupStep;
