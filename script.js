document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scrolled Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Scroll Observer for Fade-In Elements
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));

    // Form Submission Handler Logic (Mocking the AI prediction)
    const handleFormSubmit = (formId, resultId, diseaseName) => {
        const form = document.getElementById(formId);
        const resultDiv = document.getElementById(resultId);

        if(form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                resultDiv.classList.remove('result-hidden');
                
                // Simulate processing
                resultDiv.className = 'result';
                resultDiv.innerHTML = `Analyzing ${diseaseName} Parameters... <span style="font-size: 1.5rem">⌛</span>`;
                
                setTimeout(() => {
                    // Randomize outcome for demonstration purposes
                    const isAtRisk = Math.random() > 0.5;
                    
                    if(isAtRisk) {
                        resultDiv.classList.add('result-risk');
                        const accuracy = (Math.random() * 15 + 75).toFixed(1); // 75-90%
                        resultDiv.innerHTML = `⚠️ <strong>High Risk Detected</strong><br>Our model predicts a higher likelihood of ${diseaseName}. (Confidence: ${accuracy}%)<br>Please consult a medical professional immediately.`;
                    } else {
                        resultDiv.classList.add('result-safe');
                        const accuracy = (Math.random() * 10 + 85).toFixed(1); // 85-95%
                        resultDiv.innerHTML = `✅ <strong>Low Risk</strong><br>Our model predicts a low likelihood of ${diseaseName}. (Confidence: ${accuracy}%)<br>Continue maintaining a healthy lifestyle!`;
                    }

                }, 1500);
            });
        }
    };

    // Attach event listeners for each prediction form
    handleFormSubmit('heart-form', 'heart-result', 'Heart Disease');
    handleFormSubmit('stroke-form', 'stroke-result', 'Stroke');
    handleFormSubmit('diabetes-form', 'diabetes-result', 'Diabetes');
    handleFormSubmit('kidney-form', 'kidney-result', 'Chronic Kidney Disease');

});
