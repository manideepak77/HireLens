from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from parser import parse_resume
from ai_engine import analyze_resume

app = FastAPI(title="Why Did You Reject Me? API")

# Setup CORS to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For hackathon, allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {"status": "ok"}

@app.post("/api/analyze")
async def analyze_endpoint(
    job_description: str = Form(...),
    resume: UploadFile = File(...)
):
    try:
        # Read the file contents
        contents = await resume.read()
        
        # Parse the text from PDF/DOCX
        resume_text = parse_resume(contents, resume.filename)
        
        # Analyze using AI Engine
        result = analyze_resume(resume_text, job_description)
        
        return result
        
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
