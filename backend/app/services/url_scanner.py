import re
import socket
from urllib.parse import urlparse
from app.models.schemas import URLScanResult

class URLScanner:
    def __init__(self):
        self.suspicious_tlds = {'.xyz', '.top', '.club', '.win', '.gq', '.cc', '.bd', '.ke', '.tk', '.ml', '.ga', '.cf', '.click'}
        self.ip_pattern = re.compile(r'^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$')

    def scan(self, url: str) -> URLScanResult:
        flags = []
        risk_score = 0
        
        if not url.startswith(('http://', 'https://')):
            url = 'http://' + url
            
        parsed = urlparse(url)
        domain = parsed.netloc
        
        # Check 1: IP-based URL
        if self.ip_pattern.match(domain):
            flags.append("IP-based URL detected")
            risk_score += 40

        # Check 2: Suspicious TLD
        tld = '.' + domain.split('.')[-1] if '.' in domain else ''
        if tld in self.suspicious_tlds:
            flags.append(f"Suspicious TLD detected: {tld}")
            risk_score += 20

        # Check 3: URL Length
        if len(url) > 75:
            flags.append("URL is suspiciously long")
            risk_score += 10

        # Check 4: Multiple Subdomains
        subdomains = domain.split('.')
        if len(subdomains) > 4: # e.g., sub.sub.sub.domain.com
            flags.append("Excessive subdomains")
            risk_score += 15
            
        # Check 5: @ symbol in URL (often used to obscure destination)
        if '@' in url:
            flags.append("Contains '@' symbol (obfuscation risk)")
            risk_score += 30

        is_safe = risk_score < 50
        
        return URLScanResult(
            url=url,
            is_safe=is_safe,
            risk_score=min(risk_score, 100),
            flags=flags,
            details={
                "domain": domain,
                "tld": tld,
                "length": len(url)
            }
        )
