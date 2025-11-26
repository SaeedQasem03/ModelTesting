# Model Testing & Prompt Tuning Platform

A powerful web application for testing, tuning, and comparing AI models (Gemini 2.5 Flash) using various prompt strategies. Built with Django (Backend) and React (Frontend).

## 🚀 Features

- **Dual Model Testing**: Compare responses from two model instances side-by-side.
- **Prompt Tuning Workflows**:
  - **Task Continuation**: Test how models continue a given task.
  - **Course Correction**: Guide models back on track when they deviate.
  - **Instructional**: Test adherence to specific complex instructions.
- **Flexible Genres**: Code Generation, Informational, Conversational, and custom genres.
- **Interactive Feedback Loop**:
  - **Feedback**: Mark responses as Correct or Incorrect.
  - **Nudge Mechanism**: If a model fails, "nudge" it with specific corrective instructions without restarting the session.
  - **Success Workflow**: Automatically prompts for next steps when both models perform correctly.
- **Session Management**: Track full conversation history and feedback.

## 🛠️ Tech Stack

- **Backend**: Python, Django, Django REST Framework
- **Frontend**: React, Vite, TailwindCSS, Framer Motion
- **AI Integration**: Google Gemini API (Gemini 1.5/2.5 Flash)
- **Database**: SQLite (Default)

## 📦 Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- Google Gemini API Key

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Create and activate a virtual environment:
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Configure Environment Variables:
1. Create a `.env` file in `backend/`.
2. Add your API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

Run Migrations and Start Server:
```bash
python manage.py migrate
python manage.py runserver
```
The backend will run at `http://localhost:8000`.

### 2. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
The frontend will run at `http://localhost:5173`.

## 🎮 Usage Guide

1.  **Start a Session**: Open the app, select your Task Type and Genre.
2.  **Define System Prompt**: Set the ground rules for your models (e.g., "You are a strict code reviewer").
3.  **Test Prompts**: Enter a user prompt. Both models will reply.
4.  **Evaluate**:
    - Mark responses as **Correct** (Green Check) or **Incorrect** (Red X).
    - If a model is incorrect, a **Nudge Modal** will appear. Give it a hint or correction (e.g., "You forgot to handle the edge case").
    - The model will retry based on your nudge.
5.  **Success**: Once both models are correct, you can choose to start a new prompt or finish the session.

## 📄 License
[MIT](LICENSE)
