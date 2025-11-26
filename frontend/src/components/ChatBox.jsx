import React, { useEffect, useRef } from 'react';

const ChatBox = ({ modelName, conversation, onNudge, onFeedback }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [conversation?.messages]);

    if (!conversation) return <div className="text-center text-gray-500">Loading...</div>;

    return (
        <div className="flex flex-col h-full bg-slate-900/50 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
                <h3 className="font-bold text-lg text-blue-400">{modelName}</h3>
                <button
                    onClick={onNudge}
                    className="text-xs bg-yellow-600/20 text-yellow-400 px-2 py-1 rounded hover:bg-yellow-600/40 transition-colors"
                >
                    Nudge
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {conversation.messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[85%] p-3 rounded-lg text-sm ${msg.role === 'user'
                                    ? (msg.is_nudge ? 'bg-yellow-900/30 border border-yellow-700/50 text-yellow-100' : 'bg-blue-600 text-white')
                                    : 'bg-slate-700 text-slate-200'
                                }`}
                        >
                            {msg.is_nudge && <div className="text-xs text-yellow-500 font-bold mb-1">NUDGE</div>}
                            <div className="whitespace-pre-wrap">{msg.content}</div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-3 border-t border-slate-700 bg-slate-800/30 flex justify-center gap-2">
                <button
                    onClick={() => onFeedback(true)}
                    className="text-green-400 hover:bg-green-900/30 p-2 rounded"
                    title="Mark Correct"
                >
                    ✓ Correct
                </button>
                <button
                    onClick={() => onFeedback(false)}
                    className="text-red-400 hover:bg-red-900/30 p-2 rounded"
                    title="Mark Incorrect"
                >
                    ✗ Incorrect
                </button>
            </div>
        </div>
    );
};

export default ChatBox;
