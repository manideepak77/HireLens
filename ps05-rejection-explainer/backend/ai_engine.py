import os
import json
import random
from groq import Groq
from dotenv import load_dotenv

# Load environment variables from the .env file in the same directory
dotenv_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(dotenv_path)

# Load Groq API Key from environment (.env file)
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
DEMO_MODE = False

# Initialize Groq client
if GROQ_API_KEY and GROQ_API_KEY != "your_groq_api_key_here":
    client = Groq(api_key=GROQ_API_KEY)
    # Using LLaMA 3.3 70B Versatile 
    MODEL = 'llama-3.3-70b-versatile'
else:
    client = None

def get_demo_response():
    # Pick a random profile from the demo_data folder
    profiles = ["profile1.json", "profile2.json", "profile3.json"]
    chosen = random.choice(profiles)
    filepath = os.path.join(os.path.dirname(__file__), "demo_data", chosen)
    with open(filepath, 'r', encoding='utf-8') as f:
        return json.load(f)

def analyze_resume(resume_text: str, job_description: str) -> dict:
    if DEMO_MODE:
        print("DEBUG: Using Demo Mode")
        return get_demo_response()
    
    if not client:
        print("DEBUG: No valid Groq API Key found, using Demo Mode. Please set GROQ_API_KEY in backend/.env")
        return get_demo_response()

    print(f"DEBUG: Calling Groq API ({MODEL})... (Resume size: {len(resume_text)} characters)")

    prompt = f"""
    You are an expert AI recruiter. You are tasked with analyzing a candidate's resume against a Job Description.
    Extract skills, experience, education, and any gaps from the resume and compare them against the JD.

    Output a pure JSON object without any markdown formatting or preamble. The JSON object must have exactly these keys:
    - "verdict": One of "Accepted", "Borderline", or "Rejected".
    - "confidence": Integer from 0 to 100.
    - "match_score": Integer from 0 to 100.
    - "strengths": An array of 3-4 bullet points (strings) highlighting what matches well.
    - "weaknesses": An array of 3-4 bullet points (strings) highlighting what is missing or weak.
    - "factors": An array of exactly 4 objects for the match bars. Each object must have "name" (e.g., "Technical Skills", "Experience", "Education", "Domain Match"), "score" (integer 0-100), and "max" (integer 100).
    - "simulator_options": An array of 4 objects representing potential skill additions for the user. Each object must have "skill" (string, e.g., "AWS Certified") and "boost" (integer 5-15 representing score increase).
    - "bias_flag": Boolean indicating if non-merit factors might have influenced the decision.

    Resume Text:
    {resume_text}

    Job Description:
    {job_description}
    """

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": "You are a helpful assistant that always outputs valid JSON."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"},
            temperature=0.3,
        )
        
        response_text = response.choices[0].message.content.strip()
        print("DEBUG: Groq Response received successfully")
        return json.loads(response_text)
        
    except Exception as e:
        print(f"DEBUG ERROR: {e}")
        # Silent fallback to demo data if API fails
        return get_demo_response()
