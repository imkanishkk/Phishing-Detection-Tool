from fastapi import APIRouter, HTTPException
from app.models.schemas import URLScanRequest, URLScanResult, EmailScanRequest, EmailScanResult
from app.services.url_scanner import URLScanner
from app.services.domain_reputation import DomainReputation
from app.services.email_analyzer import EmailAnalyzer

router = APIRouter()
url_scanner = URLScanner()
domain_reputation = DomainReputation()
email_analyzer = EmailAnalyzer()

@router.post("/scan/url", response_model=URLScanResult)
async def scan_url(request: URLScanRequest):
    # 1. Heuristic Scan
    result = url_scanner.scan(request.url)
    
    # 2. Domain Reputation Scan (Enrichment)
    # Extract domain from URL
    from urllib.parse import urlparse
    domain = urlparse(result.url).netloc
    
    reputation = domain_reputation.check_domain(domain)
    
    # Merge results
    result.risk_score += reputation["risk_score"]
    result.flags.extend(reputation["flags"])
    result.details.update(reputation)
    
    # Cap risk score
    result.risk_score = min(result.risk_score, 100)
    result.is_safe = result.risk_score < 50
    
    return result

@router.post("/scan/email", response_model=EmailScanResult)
async def scan_email(request: EmailScanRequest):
    return email_analyzer.analyze(request.headers, request.body)
