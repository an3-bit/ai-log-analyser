from pydantic import BaseModel
from typing import List, Optional

class LogRequest(BaseModel):
    logs: str

class MitreTechnique(BaseModel):
    id: str
    name: str
    tactic: str

class AnalysisResponse(BaseModel):
    severity: str
    threat_type: str
    summary: str
    mitre_techniques: List[MitreTechnique]
    affected_assets: List[str]
    timeline: str
    recommended_actions: List[str]
    confidence: str
