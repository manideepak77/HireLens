import requests
import json

url = "http://127.0.0.1:8000/api/analyze"

job_description = """
Looking for a Senior Python Developer with experience in FastAPI, Docker, and AWS.
Must have 5+ years of experience.
"""

resume_text = """
John Doe
Software Engineer

Experience:
- 6 years of Python development
- Built APIs using FastAPI and Django
- Deployed applications on AWS using Docker
- Strong background in cloud architecture
"""

files = {
    'resume': ('resume.txt', resume_text.encode('utf-8'), 'text/plain')
}

data = {
    'job_description': job_description
}

print("Sending request to API...")
try:
    response = requests.post(url, files=files, data=data)
    response.raise_for_status()
    result = response.json()
    print("\nAPI Response:")
    print(json.dumps(result, indent=2))
except requests.exceptions.RequestException as e:
    print(f"Error: {e}")
    if hasattr(e, 'response') and e.response is not None:
        print(f"Response body: {e.response.text}")
