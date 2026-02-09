// ===== GET DOM ELEMENTS =====
const proposalScreen = document.getElementById('proposalScreen');
const loveScreen = document.getElementById('loveScreen');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const valentineImg = document.getElementById('valentineImg');
const uploadedImg = document.getElementById('uploadedImg');
const loveAudio = document.getElementById('loveAudio');

// ===== SET UP IMAGES =====
// Create a beautiful Valentine SVG for the proposal screen
const valentineSVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23ff6b9d;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23c44569;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23bg)'/%3E%3Ctext x='200' y='100' font-family='Arial' font-size='60' fill='white' text-anchor='middle'%3E💕%3C/text%3E%3Ctext x='200' y='160' font-family='Arial' font-size='32' fill='white' text-anchor='middle' font-weight='bold'%3EHappy%3C/text%3E%3Ctext x='200' y='200' font-family='Arial' font-size='32' fill='white' text-anchor='middle' font-weight='bold'%3EValentine's Day%3C/text%3E%3Ctext x='200' y='250' font-family='Arial' font-size='40' fill='white' text-anchor='middle'%3E💖%3C/text%3E%3C/svg%3E`;

// Set the Valentine image
valentineImg.src = valentineSVG;

// Handle uploaded image - if the image doesn't exist, it will show a placeholder
uploadedImg.onerror = function () {
    // Create a beautiful heart SVG as fallback
    this.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Cdefs%3E%3ClinearGradient id='heartGrad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23ff6b9d;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23c44569;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M200,350 C50,250 20,180 20,130 C20,60 60,20 110,20 C150,20 180,40 200,80 C220,40 250,20 290,20 C340,20 380,60 380,130 C380,180 350,250 200,350 Z' fill='url(%23heartGrad)'/%3E%3Ctext x='200' y='200' font-family='Arial' font-size='80' fill='white' text-anchor='middle' dominant-baseline='middle'%3E💑%3C/text%3E%3C/svg%3E`;
};

// Set audio volume (0.0 to 1.0)
loveAudio.volume = 0.7;

// ===== YES BUTTON FUNCTIONALITY =====
// When user clicks "Yes", hide proposal screen and show love message
yesBtn.addEventListener('click', () => {
    // Hide the proposal screen
    proposalScreen.style.display = 'none';

    // Show the love message screen
    loveScreen.classList.remove('hidden');

    // Play the romantic audio
    loveAudio.play().then(() => {
        console.log('Audio is playing! 🎵');
    }).catch((error) => {
        console.log('Audio playback failed:', error);
        // Try to play again after a short delay
        setTimeout(() => {
            loveAudio.play();
        }, 100);
    });

    // Optional: Add confetti or celebration effect here
    createConfetti();
});

// ===== NO BUTTON MOVING EFFECT =====
// This makes the "No" button move to a random position when user tries to hover over it
// Making it impossible to click!

noBtn.addEventListener('mouseenter', () => {
    moveNoButton();
});

// Also move the button when user tries to click it (for touch devices)
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Function to move the "No" button to a random position
function moveNoButton() {
    // Add the 'moving' class to make it absolutely positioned
    noBtn.classList.add('moving');

    // Get the viewport dimensions
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // Get the button dimensions
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Calculate random position within the viewport
    // Subtract button dimensions to ensure it stays fully visible
    const maxX = windowWidth - btnWidth - 20; // 20px padding from edge
    const maxY = windowHeight - btnHeight - 20;

    // Generate random positions
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Apply the new position to the button
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// ===== CONFETTI EFFECT (BONUS) =====
// Creates a simple confetti effect when user clicks "Yes"
function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#ffeaa7', '#ff9ff3', '#f368e0'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        // Create confetti element
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';

        // Add to body
        document.body.appendChild(confetti);

        // Animate confetti falling
        const duration = Math.random() * 3 + 2; // 2-5 seconds
        const endX = (Math.random() - 0.5) * 200; // Random horizontal movement

        confetti.animate([
            {
                transform: 'translateY(0) translateX(0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translateY(${window.innerHeight + 20}px) translateX(${endX}px) rotate(${Math.random() * 360}deg)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}


