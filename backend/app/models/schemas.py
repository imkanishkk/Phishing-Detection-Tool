from pydantic import BaseModel
from typing import List, Optional

class URLScanRequest(BaseModel):
    url: str

class URLScanResult(BaseModel):
    url: str
    is_safe: bool
    risk_score: float  # 0 to 100
    flags: List[str]
    details: dict

class EmailScanRequest(BaseModel):
    headers: str
    body: Optional[str] = None

class EmailScanResult(BaseModel):
    is_safe: bool
    risk_score: float
    flags: List[str]
    spf_status: Optional[str]
    dkim_status: Optional[str]
    dmarc_status: Optional[str]
