# AI Log Analyst

AI Log Analyst is an AI-powered cybersecurity tool that accepts raw server/application logs and returns a structured incident report. It uses the Anthropic Claude API to intelligently parse unstructured logs, identify threats, map them to MITRE ATT&CK techniques, and recommend actionable mitigation steps.

## Prerequisites
- Python 3.11+
- Anthropic API key (`claude-sonnet-4-20250514` model access)

## Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd ai-log-analyst
   ```

2. **Set up Python virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your ANTHROPIC_API_KEY
   ```

5. **Run the backend**
   ```bash
   uvicorn main:app --reload --port 8000
   ```

6. **Open the frontend**
   Open `frontend/index.html` directly in your web browser. No build step required!

## How to Test
Copy the contents of `sample_logs/brute_force.log` and paste them into the web UI textarea. Click "Analyze Logs" to see the AI generate a structured incident report. You can also try `sample_logs/sql_injection.log` and `sample_logs/normal_traffic.log`.

## Architecture

```
Browser (index.html)
     |
     | POST /analyze { logs: "..." }
     ↓
FastAPI (main.py)
     |
     | analyze_logs(logs)
     ↓
analyzer.py
     |
     | Anthropic API call
     ↓
Claude claude-sonnet-4-20250514
     |
     | JSON incident report
     ↓
Browser renders report
```

## Demo Talking Points (AI Tinkerers)
- **The System Prompt:** The system prompt is the core of the intelligence — it forces Claude to act as a SOC analyst and return strict JSON.
- **MITRE ATT&CK Mapping:** Automatically mapping raw logs to industry-standard threat frameworks adds immense professional credibility.
- **Structured Output:** Returning JSON instead of raw text makes it trivial to extend this tool (e.g., pipe to Slack, email alerts, or SIEM ingestion).
- **Next Steps:** Future improvements could include streaming output, bulk file upload, and multi-log correlation across different log sources.
