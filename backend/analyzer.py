import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Load environment variables from .env file
load_dotenv()

# Initialize the Gemini client
api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key)

def analyze_logs(logs: str) -> dict:
    """
    Analyzes raw logs using Gemini and returns a structured JSON incident report.
    """
    print(f"[*] Analyzing {len(logs)} characters of log data...")
    
    system_prompt = """You are a senior cybersecurity analyst and SOC (Security Operations Center) expert. 
You will be given raw log entries from servers, applications, or network devices.

Your job is to:
1. Analyze the logs carefully for suspicious patterns, anomalies, or active threats
2. Identify what kind of attack or event is occurring (if any)
3. Map findings to MITRE ATT&CK techniques where applicable
4. Assign a severity level: CRITICAL, HIGH, MEDIUM, LOW, or INFO
5. Write a clear, actionable incident report

Always respond in the following JSON format and nothing else:
{
  "severity": "CRITICAL | HIGH | MEDIUM | LOW | INFO",
  "threat_type": "short name of the threat or event type",
  "summary": "2-3 sentence plain English summary of what happened",
  "mitre_techniques": [
    { "id": "T1110", "name": "Brute Force", "tactic": "Credential Access" }
  ],
  "affected_assets": ["list of IPs, usernames, or services involved"],
  "timeline": "brief description of the sequence of events in the logs",
  "recommended_actions": [
    "Action 1",
    "Action 2",
    "Action 3"
  ],
  "confidence": "HIGH | MEDIUM | LOW"
}"""

    try:
        print("[*] Sending request to Gemini API (gemini-2.5-flash)...")
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=f"Here are the logs to analyze:\n\n{logs}",
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                response_mime_type="application/json",
            )
        )
        
        # Extract the text from the response
        response_text = response.text
        print("[*] Received response from Gemini API. Parsing JSON...")
        
        # Parse the JSON response
        try:
            parsed_json = json.loads(response_text)
            print("[+] Successfully parsed JSON response.")
            return parsed_json
        except json.JSONDecodeError as e:
            print(f"[-] Error parsing JSON: {e}")
            print(f"[-] Raw response: {response_text}")
            return {
                "error": "Failed to parse JSON from AI response",
                "raw_response": response_text
            }
            
    except Exception as e:
        print(f"[-] API error: {e}")
        return {"error": str(e)}
