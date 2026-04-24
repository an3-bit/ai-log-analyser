from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import LogRequest
from analyzer import analyze_logs

app = FastAPI(title="AI Log Analyst API")

# Allow all origins for the frontend to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    """Health check endpoint to verify the API is running."""
    return {"status": "ok"}

@app.post("/analyze")
async def analyze(request: LogRequest):
    """
    Endpoint to analyze raw logs and return a structured incident report.
    """
    if not request.logs.strip():
        raise HTTPException(status_code=400, detail="Logs cannot be empty")
        
    result = analyze_logs(request.logs)
    
    if "error" in result:
        # Return a 500 error if something went wrong during analysis
        raise HTTPException(status_code=500, detail=result["error"])
        
    return result
