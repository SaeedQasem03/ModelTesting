import React, { useState } from 'react';
import { motion } from 'framer-motion';

const NudgeModal = ({ isOpen, onClose, onSubmit, modelName }) => {
    const [nudgeText, setNudgeText] = useState('');

    if (!isOpen) return null;

    const handleSubmit = () => {
        if (nudgeText.trim()) {
            onSubmit(nudgeText);
            setNudgeText('');
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-slate-800 border border-slate-600 p-6 rounded-xl w-full max-w-md shadow-2xl"
            >
                <h3 className="text-xl font-bold mb-4 text-white">Nudge {modelName}</h3>
                <p className="text-sm text-gray-400 mb-4">
                    Provide a corrective instruction to help the model improve its response.
                    This will be added to its specific history.
                </p>

                <textarea
                    value={nudgeText}
                    onChange={(e) => setNudgeText(e.target.value)}
                    className="w-full h-32 mb-4 bg-slate-900 border-slate-700 focus:border-yellow-500"
                    placeholder="e.g., You missed the edge case where..."
                    autoFocus
                />

                <div className="flex justify-end gap-3">
                    <button onClick={onClose} className="btn-secondary text-sm">
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="btn-primary bg-yellow-600 hover:bg-yellow-500 text-sm"
                        disabled={!nudgeText.trim()}
                    >
                        Send Nudge
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default NudgeModal;
