# PS 05 — "Why Did You Reject Me?"

An AI-powered resume rejection explainer built for the 24-hour hackathon. This application analyzes a candidate's resume against a job description, provides a realistic verdict, breaks down the matching factors, and suggests actionable improvements.

## Features
- **AI Resume Parsing**: Extracts text from PDF and DOCX files.
- **Llama 3.3 Engine**: Uses Groq API to analyze the resume against the JD and generate a detailed verdict.
- **Demo Fallback**: Robust fallback to demo profiles if the Groq API fails or rate limits.
- **Bias Flagging**: Detects and alerts if non-merit factors might have influenced the decision.
- **Factor Breakdown**: Visualizes the match across Skills, Experience, Education, etc., using a Radar chart.
- **Simulator**: A "Before vs After" simulator allowing users to tweak factor scores and see how it affects the overall match score.

## Tech Stack
- **Frontend**: React.js (Vite), Tailwind CSS v3, Recharts, Axios, Lucide React.
- **Backend**: Python, FastAPI, pdfplumber, python-docx, groq.

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `backend` directory.
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy the `.env.example` file to `.env` in the root directory (one level up from backend) or inside the backend folder, and add your Groq API key:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   DEMO_MODE=false
   ```
5. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### 2. Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the application in your browser (usually `http://localhost:5173`).

## Demo Mode
If you don't have a Groq API key or encounter rate limits during the demo, you can enable demo mode. 
Set `DEMO_MODE=true` in your `.env` file and restart the backend server. The app will seamlessly serve pre-baked JSON profiles (Rejected, Borderline, Accepted) without hitting the API.

## Project Structure
```
ps05-rejection-explainer/
├── backend/
│   ├── demo_data/        # Pre-baked JSON profiles for demo mode
│   ├── ai_engine.py      # Groq API integration logic
│   ├── main.py           # FastAPI application & endpoints
│   ├── parser.py         # PDF and DOCX text extraction
│   └── requirements.txt  # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/   # React components (Upload, Dashboard, Chart, Simulator)
│   │   ├── App.jsx       # Main application layout
│   │   ├── index.css     # Tailwind and global styles
│   │   └── main.jsx      # React entry point
│   ├── tailwind.config.js
│   └── package.json
├── .env.example
└── README.md
```
