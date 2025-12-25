// ===== STATE MANAGEMENT =====
let userData = {
    name: '',
    review: '',
    hasSubmittedReview: false
};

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
        <div style="text-align: center; padding: 2rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">✅</div>
            <h3 style="color: #4CAF50; margin-bottom: 1rem;">Thank you for your review!</h3>
            <p style="color: #666;">Redirecting to the roulette wheel...</p>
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
    
    // Calculate rotation
    // The wheel has 8 segments (45 degrees each)
    // Segments alternate: WIN, LOSE, WIN, LOSE, etc.
    // We want to land on a WIN or LOSE segment based on our result
    
    const baseRotations = 5; // Number of full spins
    const segmentAngle = 45; // Each segment is 45 degrees
    
    // Determine which segments are WIN or LOSE
    // WIN segments: 0°, 90°, 180°, 270° (segments 1, 3, 5, 7)
    // LOSE segments: 45°, 135°, 225°, 315° (segments 2, 4, 6, 8)
    
    let targetAngle;
    if (isWin) {
        // Land on a WIN segment (0°, 90°, 180°, or 270°)
        const winSegments = [0, 90, 180, 270];
        targetAngle = winSegments[Math.floor(Math.random() * winSegments.length)];
    } else {
        // Land on a LOSE segment (45°, 135°, 225°, or 315°)
        const loseSegments = [45, 135, 225, 315];
        targetAngle = loseSegments[Math.floor(Math.random() * loseSegments.length)];
    }
    
    // Add random offset within the segment (±15 degrees) for variety
    const offset = (Math.random() - 0.5) * 30;
    targetAngle += offset;
    
    // Calculate total rotation
    const totalRotation = (baseRotations * 360) + targetAngle;
    
    // Apply rotation
    wheel.style.transform = `rotate(${totalRotation}deg)`;
    
    // Show result after spin completes
    setTimeout(() => {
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
        resultIcon.textContent = '🎉';
        resultText.textContent = 'YOU WIN!';
        resultText.className = 'result-text win-text';
        resultMessage.textContent = 'Congratulations! Fortune favors you today!';
    } else {
        resultIcon.textContent = '😔';
        resultText.textContent = 'YOU LOSE';
        resultText.className = 'result-text lose-text';
        resultMessage.textContent = 'Better luck next time!';
    }
    
    // Log result (in a real app, this would be saved to backend)
    console.log('Spin Result:', {
        user: userData.name,
        result: isWin ? 'WIN' : 'LOSE',
        timestamp: new Date().toISOString()
    });
}

function resetGame() {
    const resultDisplay = document.getElementById('result-display');
    resultDisplay.classList.add('hidden');
    
    // Reset wheel rotation for visual clarity
    const wheel = document.getElementById('roulette-wheel');
    wheel.style.transition = 'none';
    wheel.style.transform = 'rotate(0deg)';
    
    // Re-enable transition after a brief moment
    setTimeout(() => {
        wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
    }, 50);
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
