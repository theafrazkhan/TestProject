# Review & Win - Test Prototype

A simple functional prototype demonstrating user flow from landing page → review submission → roulette wheel game.

## 📋 Project Overview

This is a 3-day test prototype built to evaluate:
- Clean code structure and logic
- User flow implementation
- Front-end development skills
- Ability to follow requirements

## 🎯 Features

1. **Landing Page**
   - Clean, modern design with feature cards
   - Clear call-to-action to get started

2. **Review Submission Form**
   - Name input (minimum 2 characters)
   - Review textarea (minimum 10 characters)
   - Form validation
   - Character counter
   - Data stored in localStorage

3. **Roulette Wheel**
   - Animated spinning wheel
   - Random Win/Lose outcome (50/50 probability)
   - Smooth CSS animations
   - Visual result display with modal

4. **User Flow Control**
   - Roulette accessible only after review submission
   - Smooth transitions between sections
   - Data persistence with localStorage

## 🚀 How to Run

1. **Simple Option**: Just open `index.html` in any modern web browser

2. **Local Server Option** (recommended):
   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Or using Python 2
   python -m SimpleHTTPServer 8000
   
   # Or using Node.js (if you have http-server installed)
   npx http-server
   ```
   Then open http://localhost:8000 in your browser

## 📁 Project Structure

```
clientTest/
├── index.html      # Main HTML file with all sections
├── styles.css      # All styling and animations
├── script.js       # Application logic and user flow
└── README.md       # This file
```

## 🎮 User Flow

1. User lands on the welcome page
2. Clicks "Get Started" button
3. Fills out the review form (name + review text)
4. Submits the review
5. Gets redirected to the roulette wheel
6. Spins the wheel to get Win/Lose result
7. Can spin again or reset

## 💡 Technical Highlights

### Clean Code Structure
- Separated concerns: HTML (structure), CSS (style), JS (logic)
- Well-commented, readable code
- Semantic HTML5 elements
- Modern ES6+ JavaScript

### User Experience
- Smooth animations and transitions
- Form validation with helpful error messages
- Responsive design for mobile devices
- Visual feedback for all user actions
- Accessibility considerations

### Logic Implementation
- State management with localStorage
- Access control (roulette only after review)
- Random number generation for fair 50/50 odds
- Proper event handling and validation

## 🎨 Design Features

- **Modern gradient background**: Purple theme with smooth gradients
- **Card-based layout**: Clean, organized information display
- **Smooth animations**: CSS transitions and keyframe animations
- **Responsive design**: Works on desktop, tablet, and mobile
- **Visual feedback**: Hover effects, button states, loading indicators

## 🔧 Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- LocalStorage API
- No external dependencies or frameworks

## ✅ Requirements Met

✓ Landing page with clear user flow
✓ Review submission (text input)
✓ No backend required (localStorage used)
✓ Roulette wheel with random Win/Lose
✓ Access control (review required before roulette)
✓ Clean, understandable code
✓ Simple but functional UI
✓ Proper user flow implementation

## 🎯 Key Features Demonstrated

1. **Logic & Structure**: Clear separation of concerns, modular functions
2. **User Flow**: Proper navigation and state management
3. **Front-end Skills**: Modern CSS, responsive design, animations
4. **Code Quality**: Clean, commented, maintainable code
5. **Attention to Detail**: Form validation, error handling, user feedback

## 📝 Notes

- This is a prototype/proof of concept - not production-ready
- No real database or backend API integration
- Review data stored in browser's localStorage
- Simple random number generator for Win/Lose (client-side)
- No authentication or security features (as requested)

## 🔄 Future Enhancements (if project continues)

- Backend API integration
- Database for storing reviews
- User authentication
- Analytics tracking
- More sophisticated roulette algorithm
- Sound effects and more animations
- Admin dashboard to view reviews
- Email notifications

---

**Built by**: [Your Name]
**Date**: December 25, 2025
**Purpose**: 3-day developer evaluation test
