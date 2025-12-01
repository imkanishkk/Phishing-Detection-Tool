import re
from app.models.schemas import EmailScanResult

class EmailAnalyzer:
    def analyze(self, headers: str, body: str = None) -> EmailScanResult:
        flags = []
        risk_score = 0
        
        # Simple parsing of headers (in a real app, use the email library)
        headers_dict = {}
        for line in headers.split('\n'):
            if ':' in line:
                key, value = line.split(':', 1)
                headers_dict[key.strip().lower()] = value.strip()
        
        # Check 1: SPF/DKIM/DMARC failures
        spf = headers_dict.get('received-spf', '').lower()
        dkim = headers_dict.get('dkim-signature', '')
        auth_results = headers_dict.get('authentication-results', '').lower()
        
        spf_status = "pass" if "pass" in spf or "pass" in auth_results else "fail/unknown"
        dkim_status = "present" if dkim else "missing"
        
        if "fail" in spf or "softfail" in spf:
            flags.append("SPF validation failed")
            risk_score += 30
            
        if "fail" in auth_results and "dkim" in auth_results:
             flags.append("DKIM validation failed")
             risk_score += 30

        # Check 2: Reply-To Mismatch
        from_header = headers_dict.get('from', '')
        reply_to = headers_dict.get('reply-to', '')
        
        if reply_to and from_header:
            # Extract emails
            from_email = re.search(r'<(.+?)>', from_header)
            reply_email = re.search(r'<(.+?)>', reply_to)
            
            if from_email and reply_email:
                if from_email.group(1) != reply_email.group(1):
                    flags.append("Reply-To address mismatch")
                    risk_score += 25
        
        # Check 3: Urgent keywords in Subject
        subject = headers_dict.get('subject', '').lower()
        urgent_keywords = ['urgent', 'verify', 'suspended', 'action required', 'immediate']
        if any(keyword in subject for keyword in urgent_keywords):
            flags.append("Urgent language in subject")
            risk_score += 15

        return EmailScanResult(
            is_safe=risk_score < 50,
            risk_score=min(risk_score, 100),
            flags=flags,
            spf_status=spf_status,
            dkim_status=dkim_status,
            dmarc_status="unknown" # Harder to parse from raw headers without full logic
        )
