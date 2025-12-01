import whois
from datetime import datetime
from app.models.schemas import URLScanResult

class DomainReputation:
    def check_domain(self, domain: str) -> dict:
        flags = []
        risk_score = 0
        creation_date = None
        
        try:
            w = whois.whois(domain)
            
            # Check creation date (new domains are risky)
            if w.creation_date:
                if isinstance(w.creation_date, list):
                    creation_date = w.creation_date[0]
                else:
                    creation_date = w.creation_date
                
                if creation_date:
                    age_days = (datetime.now() - creation_date).days
                    if age_days < 30:
                        flags.append(f"Domain is very new ({age_days} days old)")
                        risk_score += 50
                    elif age_days < 90:
                        flags.append(f"Domain is relatively new ({age_days} days old)")
                        risk_score += 20
            
            # Check if details are redacted (common but can be suspicious if combined with other factors)
            # This is harder to check reliably across all registrars, so we'll skip for MVP
            
        except Exception as e:
            # WHOIS lookup failed
            flags.append("WHOIS lookup failed or private")
            risk_score += 10
            
        return {
            "risk_score": risk_score,
            "flags": flags,
            "creation_date": str(creation_date) if creation_date else "Unknown",
            "registrar": w.registrar if hasattr(w, 'registrar') else "Unknown"
        }
