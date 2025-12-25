// ===== STATE MANAGEMENT =====
let userData = {
    name: '',
    review: '',
    hasSubmittedReview: false
};

// ===== CUSTOM CURSOR =====
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Add hover effect for interactive elements
const interactiveElements = document.querySelectorAll('button, input, textarea, .main-card, a');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// ===== ANIMATED BUBBLES =====
function createBubbles() {
    const body = document.body;
    const bubbleCount = 12; // Reduced for minimal effect
    
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        const size = Math.random() * 120 + 60;
        const startPosX = Math.random() * window.innerWidth;
        const duration = Math.random() * 30 + 25;
        const delay = Math.random() * 15;
        
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = startPosX + 'px';
        bubble.style.bottom = '-' + size + 'px';
        bubble.style.animationDuration = duration + 's';
        bubble.style.animationDelay = delay + 's';
        
        body.appendChild(bubble);
    }
}

createBubbles();

// ===== NAVIGATION FUNCTIONS =====
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show the requested section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

function showLanding() {
    showSection('landing-section');
}

function showReviewForm() {
    showSection('review-section');
}

function showRoulette() {
    // Only allow access if review has been submitted
    if (!userData.hasSubmittedReview) {
        alert('Please submit a review first!');
        showReviewForm();
        return;
    }
    
    showSection('roulette-section');
    // Update the user's name on the roulette page
    document.getElementById('user-name').textContent = userData.name;
}

// ===== REVIEW FORM HANDLING =====
function submitReview(event) {
    event.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value.trim();
    const review = document.getElementById('review').value.trim();
    
    // Validate
    if (name.length < 2) {
        alert('Please enter a valid name (at least 2 characters)');
        return;
    }
    
    if (review.length < 10) {
        alert('Please write a review with at least 10 characters');
        return;
    }
    
    // Store data (in a real app, this would go to a backend)
    userData.name = name;
    userData.review = review;
    userData.hasSubmittedReview = true;
    
    // Save to localStorage for persistence
    localStorage.setItem('userData', JSON.stringify(userData));
    
    // Show success message
    showSuccessMessage();
    
    // Navigate to roulette after a short delay
    setTimeout(() => {
        showRoulette();
    }, 1500);
}

function showSuccessMessage() {
    const form = document.getElementById('review-form');
    const originalHTML = form.innerHTML;
    
    form.innerHTML = `
        <div class="success-message">
            <div class="success-icon">
                <svg viewBox="0 0 24 24" class="success-check">
                    <circle cx="12" cy="12" r="11" class="success-circle"/>
                    <polyline points="7 12 11 16 17 8" class="success-checkmark"/>
                </svg>
            </div>
            <h3 class="success-title">Review Submitted</h3>
            <p class="success-text">Preparing your game...</p>
            <div class="success-loader">
                <div class="loader-spinner"></div>
            </div>
        </div>
    `;
    
    // Restore form after navigation (for if user comes back)
    setTimeout(() => {
        form.innerHTML = originalHTML;
    }, 2000);
}

// ===== CHARACTER COUNTER FOR REVIEW =====
document.addEventListener('DOMContentLoaded', () => {
    const reviewTextarea = document.getElementById('review');
    const charCount = document.querySelector('.char-count');
    
    if (reviewTextarea && charCount) {
        reviewTextarea.addEventListener('input', (e) => {
            const length = e.target.value.length;
            if (length < 10) {
                charCount.textContent = `${10 - length} more characters needed`;
                charCount.style.color = '#999';
            } else {
                charCount.textContent = `${length} characters ✓`;
                charCount.style.color = '#4CAF50';
            }
        });
    }
    
    // Check if user has already submitted a review
    const savedData = localStorage.getItem('userData');
    if (savedData) {
        userData = JSON.parse(savedData);
    }
});

// ===== ROULETTE WHEEL LOGIC =====
let isSpinning = false;

function spinWheel() {
    if (isSpinning) return;
    
    isSpinning = true;
    const spinButton = document.getElementById('spin-button');
    const wheel = document.getElementById('roulette-wheel');
    
    // Disable button during spin
    spinButton.disabled = true;
    spinButton.textContent = 'Spinning...';
    
    // Generate random result
    const isWin = Math.random() < 0.5; // 50/50 chance
    console.log('🎰 Spin Result:', isWin ? 'WIN' : 'LOSE');
    
    // Calculate rotation
    // The wheel has 6 segments (60 degrees each)
    // Segments alternate: WIN, LOSE, WIN, LOSE, WIN, LOSE
    // We want to land on a WIN or LOSE segment based on our result
    
    const baseRotations = 5; // Number of full spins
    const segmentAngle = 60; // Each segment is 60 degrees
    
    // Determine which segments are WIN or LOSE
    // WIN segments: 0°, 120°, 240° (segments 1, 3, 5)
    // LOSE segments: 60°, 180°, 300° (segments 2, 4, 6)
    
    let targetAngle;
    if (isWin) {
        // Land on a WIN segment (0°, 120°, or 240°)
        const winSegments = [0, 120, 240];
        targetAngle = winSegments[Math.floor(Math.random() * winSegments.length)];
    } else {
        // Land on a LOSE segment (60°, 180°, or 300°)
        const loseSegments = [60, 180, 300];
        targetAngle = loseSegments[Math.floor(Math.random() * loseSegments.length)];
    }
    
    // Add random offset within the segment (±20 degrees) for variety
    const offset = (Math.random() - 0.5) * 40;
    targetAngle += offset;
    
    console.log('🎯 Target Angle:', targetAngle.toFixed(2), '°');
    
    // Calculate total rotation
    const totalRotation = (baseRotations * 360) + targetAngle;
    
    // Apply rotation
    wheel.style.transform = `rotate(${totalRotation}deg)`;
    
    // Show result after spin completes
    setTimeout(() => {
        console.log('✅ Showing result modal for:', isWin ? 'WIN' : 'LOSE');
        showResult(isWin);
        isSpinning = false;
        spinButton.disabled = false;
        spinButton.textContent = 'Spin Again';
    }, 4000); // Match the CSS transition duration
}

function showResult(isWin) {
    const resultDisplay = document.getElementById('result-display');
    const resultIcon = document.getElementById('result-icon');
    const resultText = document.getElementById('result-text');
    const resultMessage = document.getElementById('result-message');
    
    resultDisplay.classList.remove('hidden');
    
    if (isWin) {
        resultIcon.className = 'result-icon win';
        resultIcon.innerHTML = `
            <svg viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12"/>
            </svg>
        `;
        resultText.textContent = 'YOU WIN';
        resultText.className = 'result-text win-text';
        resultMessage.textContent = 'Congratulations! You got lucky today.';
    } else {
        resultIcon.className = 'result-icon lose';
        resultIcon.innerHTML = `
            <svg viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
        `;
        resultText.textContent = 'YOU LOSE';
        resultText.className = 'result-text lose-text';
        resultMessage.textContent = 'Better luck next time.';
    }
    
    // Log result (in a real app, this would be saved to backend)
    console.log('Spin Result:', {
        user: userData.name,
        result: isWin ? 'WIN' : 'LOSE',
        timestamp: new Date().toISOString()
    });
}

function goBackHome() {
    const resultDisplay = document.getElementById('result-display');
    resultDisplay.classList.add('hidden');
    
    // Reset wheel rotation
    const wheel = document.getElementById('roulette-wheel');
    wheel.style.transition = 'none';
    wheel.style.transform = 'rotate(0deg)';
    
    // Clear all data and go back to landing page
    userData = {
        name: '',
        review: '',
        hasSubmittedReview: false
    };
    localStorage.removeItem('userData');
    
    // Reset spinning state
    isSpinning = false;
    
    // Go back to landing page
    showLanding();
}

// ===== UTILITY FUNCTIONS =====
function clearUserData() {
    userData = {
        name: '',
        review: '',
        hasSubmittedReview: false
    };
    localStorage.removeItem('userData');
    showLanding();
}

// Optional: Add keyboard shortcuts for better UX
document.addEventListener('keydown', (e) => {
    // Press 'R' on roulette page to spin
    if (e.key === 'r' || e.key === 'R') {
        const rouletteSection = document.getElementById('roulette-section');
        if (rouletteSection.classList.contains('active') && !isSpinning) {
            spinWheel();
        }
    }
});
