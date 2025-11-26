import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const createSession = async (taskType, genre, systemPrompt) => {
    const response = await api.post('/sessions/', {
        task_type: taskType,
        genre: genre,
        system_prompt: systemPrompt,
    });
    return response.data;
};

export const getSession = async (sessionId) => {
    const response = await api.get(`/sessions/${sessionId}/`);
    return response.data;
};

export const submitPrompt = async (sessionId, prompt) => {
    const response = await api.post(`/sessions/${sessionId}/prompt/`, {
        prompt: prompt,
    });
    return response.data;
};

export const submitNudge = async (sessionId, modelIdentifier, nudgeText) => {
    const response = await api.post(`/sessions/${sessionId}/nudge/`, {
        model_identifier: modelIdentifier,
        nudge: nudgeText,
    });
    return response.data;
};

export const submitFeedback = async (sessionId, modelIdentifier, isCorrect, comments) => {
    const response = await api.post(`/sessions/${sessionId}/feedback/`, {
        model_identifier: modelIdentifier,
        is_correct: isCorrect,
        comments: comments,
    });
    return response.data;
};

export default api;
