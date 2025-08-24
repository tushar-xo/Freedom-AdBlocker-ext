// Popup JavaScript for Freedom AdBlocker
document.addEventListener('DOMContentLoaded', function() {
    // Simple popup with no connection errors
    console.log('Freedom AdBlocker popup loaded successfully!');
    
    // Add some fun interactive effects to the welcome text
    const welcomeText = document.querySelector('.welcome-text');
    if (welcomeText) {
        welcomeText.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(2deg)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        welcomeText.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
        
        welcomeText.addEventListener('click', function() {
            // Add a fun click effect
            this.style.animation = 'textGradient 1s linear, wiggle 0.5s ease-in-out';
            setTimeout(() => {
                this.style.animation = 'textGradient 5s linear infinite, wiggle 4s ease-in-out infinite';
            }, 1000);
        });
    }
    
    // Add click effects to quotes
    const quotes = document.querySelectorAll('.quote');
    quotes.forEach(quote => {
        quote.addEventListener('click', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.2s ease';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    // Add a subtle floating animation to the body
    document.body.style.animation = 'funkyGradient 12s ease infinite, float 6s ease-in-out infinite';
    
    // Add CSS for floating effect
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
        }
    `;
    document.head.appendChild(style);
});
