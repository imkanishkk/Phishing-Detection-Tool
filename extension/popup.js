document.addEventListener('DOMContentLoaded', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const currentUrl = tabs[0].url;
        document.getElementById('currentUrl').textContent = currentUrl;

        document.getElementById('scanBtn').addEventListener('click', () => {
            const resultDiv = document.getElementById('result');
            resultDiv.style.display = 'block';
            resultDiv.textContent = 'Scanning...';
            resultDiv.className = 'status';

            chrome.runtime.sendMessage({ action: "scanUrl", url: currentUrl }, (response) => {
                if (response.error) {
                    resultDiv.textContent = 'Error: ' + response.error;
                    return;
                }

                if (response.is_safe) {
                    resultDiv.textContent = '✅ Safe (Risk Score: ' + response.risk_score + ')';
                    resultDiv.classList.add('safe');
                } else {
                    resultDiv.textContent = '⚠ Suspicious (Risk Score: ' + response.risk_score + ')';
                    resultDiv.classList.add('unsafe');

                    if (response.flags && response.flags.length > 0) {
                        const ul = document.createElement('ul');
                        response.flags.forEach(flag => {
                            const li = document.createElement('li');
                            li.textContent = flag;
                            ul.appendChild(li);
                        });
                        resultDiv.appendChild(ul);
                    }
                }
            });
        });
    });
});
