import React, { useState } from 'react';
import SetupStep from './components/SetupStep';
import SystemPromptStep from './components/SystemPromptStep';
import TestingInterface from './components/TestingInterface';
import { createSession } from './api';

function App() {
    const [step, setStep] = useState(1);
    const [setupData, setSetupData] = useState(null);
    const [sessionId, setSessionId] = useState(null);

    const handleSetupComplete = (data) => {
        setSetupData(data);
        setStep(2);
    };

    const handleSystemPromptComplete = async (systemPrompt) => {
        try {
            const session = await createSession(setupData.taskType, setupData.genre, systemPrompt);
            setSessionId(session.id);
            setStep(3);
        } catch (error) {
            console.error("Failed to create session", error);
            alert("Failed to start session. Check console.");
        }
    };

    const handleRestart = () => {
        setStep(1);
        setSetupData(null);
        setSessionId(null);
    };

    return (
        <div className="min-h-screen p-4 md:p-8">
            <div className="container">
                {step === 1 && (
                    <SetupStep onNext={handleSetupComplete} />
                )}

                {step === 2 && (
                    <SystemPromptStep
                        onNext={handleSystemPromptComplete}
                        onBack={() => setStep(1)}
                    />
                )}

                {step === 3 && sessionId && (
                    <TestingInterface
                        sessionId={sessionId}
                        onRestart={handleRestart}
                    />
                )}
            </div>
        </div>
    );
}

export default App;
