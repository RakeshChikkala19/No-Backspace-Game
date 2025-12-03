# ⌨️ No Backspace Typing Game

![Game Banner](https://img.shields.io/badge/Type-Fast-important) ![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-orange) ![License](https://img.shields.io/badge/License-MIT-green)

A challenging typing game that trains precision and accuracy by restricting backspace usage. Test your typing skills under pressure as you progress through increasingly difficult levels!

## 🎥 Demo Preview
text
        BACKSPACE DETECTED!
        ┌─────────────────────┐
        │                     │
        │  No backspace       │
        │  allowed in word    │
        │  mode!              │
        │                     │
        │  ┌─────┐   ┌─────┐  │
        │  │ Quit│   │Retry│  │
        │  └─────┘   └─────┘  │
        └─────────────────────┘
text

## ✨ Features

### 🎯 Progressive Challenge System
- **Phase 1: Words** - Zero tolerance! Backspace triggers immediate intervention
- **Phase 2: Sentences** - Limited lives! 3 backspace attempts before game over
- **Difficulty Levels**: Easy → Medium → Hard → Expert

### 📊 Real-time Analytics
- **WPM Calculation** (Words Per Minute)
- **Accuracy Percentage** (Character-by-character tracking)
- **Keystroke Efficiency** (Total vs Correct)
- **Time Tracking** (Per level and total)

### 🎮 Gameplay Mechanics
- **Immediate Feedback**: Color-coded character highlighting
- **Error Visualization**: Shake animations for violations
- **Smart Progression**: Auto-advance on completion
- **Level Up System**: Celebratory notifications

### 🎨 Visual Experience
- **Glowing Text Effects** (Neon cyan/pink themes)
- **Responsive Design** (Mobile to desktop optimized)
- **Animated Transitions** (Smooth state changes)
- **Glass-morphism UI** (Modern dialog designs)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/RakeshChikkala19/no-backspace-game.git

# Navigate to project
cd no-backspace-game

# Install dependencies
npm install

# Start development server
npm run dev
Visit http://localhost:5173 to play!

🕹️ How to Play
Basic Controls
Type normally - Characters appear as you type

Enter - Submit completed word/sentence

Backspace - Use strategically (limited in sentences)

Game Rules
Word Phase (Levels 1-3):

Type 5 words correctly

NO BACKSPACE allowed

Backspace triggers retry/quit dialog

Sentence Phase (Levels 4+):

Type 3 sentences

3 backspace "lives"

Lose a life per backspace

Game over when lives expire

Scoring
Speed: Words per minute

Accuracy: Percentage of correct characters

Efficiency: Keystrokes per character

Time Bonus: Faster completion = higher score

📁 Project Structure
text
src/
├── components/
│   ├── GameStats.tsx      # Live statistics panel
│   ├── TypingDisplay.tsx  # Main typing interface
│   ├── LevelIndicator.tsx # Phase & difficulty tracker
│   ├── GameOver.tsx       # Victory/Defeat screen
│   ├── StartScreen.tsx    # Welcome & instructions
│   ├── RetryDialog.tsx    # Backspace violation dialog
│   └── ui/               # shadcn/ui components
├── data/
│   └── gameData.ts       # Level content & progression
├── App.tsx               # Main game controller
└── styles/              # Tailwind configurations
🛠️ Built With
React 18 - Frontend framework

TypeScript - Type safety

Tailwind CSS - Styling utility

shadcn/ui - Component library

Sonner - Toast notifications

Vite - Build tool & dev server

📋 File Overview
Core Game Components
NoBackspaceGame.tsx - Main game controller and state management

RetryDialog.tsx - Dialog shown when backspace is used in word phase

TypingDisplay.tsx - Visual typing interface with character highlighting

GameStats.tsx - Real-time statistics display

LevelIndicator.tsx - Shows current phase and difficulty

GameOver.tsx - Victory/defeat screen with final stats

StartScreen.tsx - Game introduction and start screen

Key Game Features
Two-phase system: Words (no backspace) → Sentences (limited backspace)

Real-time feedback: Visual cues for correct/incorrect typing

Progressive difficulty: Automatically advances through levels

Statistics tracking: Accuracy, speed, and efficiency metrics

🔧 Customization
Add Custom Words/Sentences
Edit src/data/gameData.ts:

typescript
export const wordLists = {
  easy: ['your', 'custom', 'words', 'here'],
  medium: ['more', 'challenging', 'words'],
  hard: ['complex', 'vocabulary', 'terms']
};
Adjust Difficulty Settings
Modify in NoBackspaceGame.tsx:

typescript
const maxBackspaces = 3; // Change lives count for sentences
const itemCount = 5;     // Change items per level
Style Customization
Edit Tailwind classes in components or modify tailwind.config.js:

javascript
theme: {
  extend: {
    colors: {
      'glow-cyan': '#00ffff',
      'glow-pink': '#ff00ff',
    },
    animation: {
      'shake': 'shake 0.3s ease-in-out',
      'flicker': 'flicker 1.5s infinite alternate',
    }
  }
}
🧪 Testing
bash
# Run type checking
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview
🐛 Troubleshooting
Common Issues
Game doesn't start

Ensure all dependencies are installed: npm install

Check browser console for errors

Backspace not working

Verify game state is 'playing'

Check if RetryDialog is open

Styling issues

Clear browser cache

Verify Tailwind classes are properly configured

Performance problems

Reduce the number of items per level

Optimize component re-renders with useCallback/useMemo

Development Tips
Focus the game container by clicking before typing

Use Enter key to quickly advance after completing text

Monitor console logs for game state changes

🤝 Contributing
Contributions are welcome! Here's how you can help:

Fork the repository

Create a feature branch: git checkout -b feature/AmazingFeature

Commit your changes: git commit -m 'Add some AmazingFeature'

Push to the branch: git push origin feature/AmazingFeature

Open a Pull Request

Development Guidelines
Use TypeScript strict mode

Follow React functional component patterns

Use Tailwind CSS for styling

Keep components small and focused

Add JSDoc comments for complex functions

📈 Future Enhancements
Planned Features
Multiplayer typing races

Custom word list import/export

Sound effects and audio feedback

Multiple theme options

Global leaderboard

Practice mode with focus areas

Achievement system with badges

Export statistics as CSV/JSON

Possible Improvements
Add keyboard layout visualization

Implement typing rhythm analysis

Create difficulty customization options

Add social sharing of scores

Integrate with typing APIs for content

🙏 Acknowledgments
Inspired by classic typing tutors like Mavis Beacon

Built with modern React patterns and best practices

UI components from shadcn/ui

Toast notifications from Sonner

Design inspiration from retro typing games

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

📧 Contact & Support
For questions, suggestions, or issues:

Open an issue on GitHub

Check the discussions section

Project Link: https://github.com/RakeshChikkala19/no-backspace-game

⭐ Support the Project
If you find this project useful, please give it a star on GitHub!

🎯 Quick Start Summary
bash
# Get the game running in 3 minutes
git clone https://github.com/RakeshChikkala19/no-backspace-game.git
cd no-backspace-game
npm install
npm run dev
Happy Typing! Improve your speed, accuracy, and discipline one keystroke at a time. 🚀⌨️