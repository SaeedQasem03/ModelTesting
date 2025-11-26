import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ChatBox from './ChatBox';
import NudgeModal from './NudgeModal';
import { getSession, submitPrompt, submitNudge, submitFeedback } from '../api';

const SuccessModal = ({ isOpen, onClose, onNewPrompt, onFinish }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-slate-800 border border-slate-600 p-6 rounded-xl w-full max-w-md shadow-2xl text-center"
            >
                <h3 className="text-2xl font-bold mb-4 text-green-400">Success!</h3>
                <p className="text-gray-300 mb-6">Both models answered correctly.</p>
                <div className="flex justify-center gap-4">
                    <button onClick={onNewPrompt} className="btn-primary">Write Another Prompt</button>
                    <button onClick={onFinish} className="btn-secondary">Finish Session</button>
                </div>
            </motion.div>
        </div>
    );
};

const TestingInterface = ({ sessionId, onRestart }) => {
    const [sessionData, setSessionData] = useState(null);
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [nudgeModalOpen, setNudgeModalOpen] = useState(false);
    const [nudgeTarget, setNudgeTarget] = useState(null);

    // Feedback State: { A: 'correct'|'incorrect'|null, B: 'correct'|'incorrect'|null }
    const [feedbackStatus, setFeedbackStatus] = useState({ A: null, B: null });
    const [successModalOpen, setSuccessModalOpen] = useState(false);

    const fetchSession = async () => {
        try {
            const data = await getSession(sessionId);
            setSessionData(data);
        } catch (error) {
            console.error("Failed to fetch session", error);
        }
    };

    useEffect(() => {
        fetchSession();
    }, [sessionId]);

    // Reset feedback when a new prompt is sent (new round)
    const handleSendPrompt = async () => {
        if (!prompt.trim()) return;
        setLoading(true);
        setFeedbackStatus({ A: null, B: null }); // Reset feedback
        try {
            await submitPrompt(sessionId, prompt);
            setPrompt('');
            await fetchSession();
        } catch (error) {
            console.error("Failed to send prompt", error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenNudge = (modelId) => {
        setNudgeTarget(modelId);
        setNudgeModalOpen(true);
    };

    const handleSubmitNudge = async (text) => {
        try {
            await submitNudge(sessionId, nudgeTarget, text);
            // Reset feedback for the nudged model so it can be graded again
            setFeedbackStatus(prev => ({ ...prev, [nudgeTarget]: null }));
            await fetchSession();
        } catch (error) {
            console.error("Failed to nudge", error);
        }
    };

    const handleFeedback = async (modelId, isCorrect) => {
        // Optimistically update local state
        const newStatus = { ...feedbackStatus, [modelId]: isCorrect ? 'correct' : 'incorrect' };
        setFeedbackStatus(newStatus);

        try {
            await submitFeedback(sessionId, modelId, isCorrect, ""); // No comments prompt for now to streamline
        } catch (error) {
            console.error("Failed to submit feedback", error);
        }

        // Check Logic
        const otherModelId = modelId === 'A' ? 'B' : 'A';
        const otherStatus = newStatus[otherModelId];

        if (otherStatus) {
            // Both have been graded
            if (newStatus.A === 'correct' && newStatus.B === 'correct') {
                setSuccessModalOpen(true);
            } else {
                // At least one is incorrect
                // If both incorrect, user chooses. If one incorrect, maybe suggest?
                // User requirement: "pop a box for me to nudge the model (only one of them i choose which one )"
                // We will open the nudge modal. If both wrong, we might need a selection step, 
                // but for now let's just pick the one that was just marked wrong, or if both wrong, 
                // maybe let user click the nudge button manually?
                // Actually, user said "pop a box". 

                if (newStatus[modelId] === 'incorrect') {
                    handleOpenNudge(modelId);
                } else if (otherStatus === 'incorrect') {
                    handleOpenNudge(otherModelId);
                }
            }
        } else {
            // Only one graded, wait for other.
            // But what if this was a post-nudge grade?
            // If we nudged A, B is already 'correct' (presumably).
            // So checking 'otherStatus' covers it if we persisted B's status.
            // But wait, if we send a new prompt, we reset both.
            // If we nudge A, we reset A. B keeps 'correct'.
            // So when we grade A (post-nudge) as correct, B is correct -> Success Modal.
        }
    };

    const handleNewPrompt = () => {
        setSuccessModalOpen(false);
        // Focus input?
    };

    const handleFinish = () => {
        setSuccessModalOpen(false);
        onRestart();
    };

    if (!sessionData) return <div className="p-10 text-center">Loading Session...</div>;

    const convA = sessionData.conversations.find(c => c.model_identifier === 'A');
    const convB = sessionData.conversations.find(c => c.model_identifier === 'B');

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-screen flex flex-col p-4 gap-4"
        >
            {/* Header */}
            <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div>
                    <h1 className="text-xl font-bold heading-gradient">Model Testing Arena</h1>
                    <p className="text-xs text-gray-400">
                        Task: {sessionData.task_type} | Genre: {sessionData.genre}
                    </p>
                </div>
                <button onClick={onRestart} className="btn-secondary text-xs">
                    New Session
                </button>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
                <ChatBox
                    modelName="Model A (Gemini 2.5 Flash)"
                    conversation={convA}
                    onNudge={() => handleOpenNudge('A')}
                    onFeedback={(isCorrect) => handleFeedback('A', isCorrect)}
                />
                <ChatBox
                    modelName="Model B (Gemini 2.5 Flash)"
                    conversation={convB}
                    onNudge={() => handleOpenNudge('B')}
                    onFeedback={(isCorrect) => handleFeedback('B', isCorrect)}
                />
            </div>

            {/* Input Area */}
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 flex gap-4">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter prompt for both models..."
                    className="flex-1 h-20 resize-none bg-slate-900 focus:ring-2 focus:ring-blue-500"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendPrompt();
                        }
                    }}
                />
                <button
                    onClick={handleSendPrompt}
                    disabled={loading || !prompt.trim()}
                    className={`btn-primary w-32 flex items-center justify-center ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Sending...' : 'Send'}
                </button>
            </div>

            <NudgeModal
                isOpen={nudgeModalOpen}
                onClose={() => setNudgeModalOpen(false)}
                onSubmit={handleSubmitNudge}
                modelName={`Model ${nudgeTarget}`}
            />

            <SuccessModal
                isOpen={successModalOpen}
                onClose={() => setSuccessModalOpen(false)}
                onNewPrompt={handleNewPrompt}
                onFinish={handleFinish}
            />
        </motion.div>
    );
};

export default TestingInterface;
