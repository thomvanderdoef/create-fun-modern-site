// Multiplication Game Logic
class MultiplicationGame {
    constructor() {
        this.score = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.lives = 3;
        this.level = 1;
        this.problemsSolved = 0;
        this.currentProblem = {};
        this.maxTable = 3; // Start with tables 1, 2, 3
        this.achievements = [];
        
        this.init();
    }
    
    init() {
        this.generateProblem();
        this.updateDisplay();
        this.setupEventListeners();
        this.showWelcomeMessage();
    }
    
    setupEventListeners() {
        const answerInput = document.getElementById('answer');
        const submitBtn = document.getElementById('submit-btn');
        
        // Submit on Enter key
        answerInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkAnswer();
            }
        });
        
        // Submit on button click
        submitBtn.addEventListener('click', () => this.checkAnswer());
        
        // Focus answer input
        answerInput.focus();
    }
    
    generateProblem() {
        // Generate based on current level (which tables to include)
        const num1 = Math.floor(Math.random() * this.maxTable) + 1;
        const num2 = Math.floor(Math.random() * 12) + 1; // 1-12 for second number
        
        this.currentProblem = {
            num1: num1,
            num2: num2,
            answer: num1 * num2
        };
        
        // Display the problem
        document.getElementById('num1').textContent = num1;
        document.getElementById('num2').textContent = num2;
        document.getElementById('answer').value = '';
        document.getElementById('answer').focus();
        
        // Clear feedback
        document.getElementById('feedback').className = 'feedback';
        document.getElementById('feedback').textContent = '';
    }
    
    checkAnswer() {
        const userAnswer = parseInt(document.getElementById('answer').value);
        const correct = userAnswer === this.currentProblem.answer;
        const feedbackEl = document.getElementById('feedback');
        
        if (isNaN(userAnswer)) {
            feedbackEl.className = 'feedback';
            feedbackEl.textContent = 'Please enter a number! 🔢';
            return;
        }
        
        if (correct) {
            this.handleCorrectAnswer(feedbackEl);
        } else {
            this.handleIncorrectAnswer(feedbackEl);
        }
        
        // Generate next problem after delay
        setTimeout(() => {
            if (this.lives > 0) {
                this.generateProblem();
            }
        }, 2000);
    }
    
    handleCorrectAnswer(feedbackEl) {
        this.score += (10 + (this.streak * 2)); // Bonus points for streaks
        this.streak++;
        this.problemsSolved++;
        
        if (this.streak > this.bestStreak) {
            this.bestStreak = this.streak;
        }
        
        feedbackEl.className = 'feedback correct';
        const messages = [
            '🎉 Awesome!', '⭐ Perfect!', '🚀 Great job!', 
            '💫 Amazing!', '🎯 Bullseye!', '🌟 Fantastic!'
        ];
        const bonusText = this.streak > 3 ? ` +${this.streak * 2} streak bonus!` : '';
        feedbackEl.textContent = messages[Math.floor(Math.random() * messages.length)] + bonusText;
        
        this.checkForLevelUp();
        this.checkForAchievements();
        this.updateDisplay();
    }
    
    handleIncorrectAnswer(feedbackEl) {
        this.lives--;
        this.streak = 0;
        
        feedbackEl.className = 'feedback incorrect';
        const correctAnswer = this.currentProblem.answer;
        feedbackEl.textContent = `💭 Not quite! ${this.currentProblem.num1} × ${this.currentProblem.num2} = ${correctAnswer}`;
        
        if (this.lives <= 0) {
            this.endGame();
        } else {
            this.updateDisplay();
        }
    }
    
    skipProblem() {
        const feedbackEl = document.getElementById('feedback');
        const correctAnswer = this.currentProblem.answer;
        feedbackEl.className = 'feedback';
        feedbackEl.textContent = `📝 The answer was: ${this.currentProblem.num1} × ${this.currentProblem.num2} = ${correctAnswer}`;
        
        this.streak = Math.max(0, this.streak - 1); // Small penalty
        this.updateDisplay();
        
        setTimeout(() => {
            this.generateProblem();
        }, 2000);
    }
    
    checkForLevelUp() {
        const requiredScore = this.level * 100;
        if (this.score >= requiredScore && this.maxTable < 12) {
            this.level++;
            this.maxTable = Math.min(12, this.level + 2); // Gradually increase difficulty
            this.addAchievement(`🆙 Level ${this.level} Unlocked!`);
        }
    }
    
    checkForAchievements() {
        if (this.streak === 5 && !this.achievements.includes('streak5')) {
            this.addAchievement('🔥 5 in a row!');
            this.achievements.push('streak5');
        }
        
        if (this.streak === 10 && !this.achievements.includes('streak10')) {
            this.addAchievement('⚡ 10 streak master!');
            this.achievements.push('streak10');
        }
        
        if (this.problemsSolved === 25 && !this.achievements.includes('solved25')) {
            this.addAchievement('🎯 25 problems solved!');
            this.achievements.push('solved25');
        }
        
        if (this.problemsSolved === 50 && !this.achievements.includes('solved50')) {
            this.addAchievement('🏆 Half-century hero!');
            this.achievements.push('solved50');
        }
        
        if (this.score >= 500 && !this.achievements.includes('score500')) {
            this.addAchievement('💰 High scorer!');
            this.achievements.push('score500');
        }
    }
    
    addAchievement(text) {
        const achievementsEl = document.getElementById('achievements');
        const badge = document.createElement('div');
        badge.className = 'achievement';
        badge.textContent = text;
        achievementsEl.appendChild(badge);
        
        // Remove after 5 seconds
        setTimeout(() => {
            badge.remove();
        }, 5000);
    }
    
    updateDisplay() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('streak').textContent = this.streak;
        document.getElementById('level').textContent = this.level;
        
        // Update lives display
        const livesEl = document.getElementById('lives');
        livesEl.textContent = '❤️'.repeat(this.lives) + '💔'.repeat(3 - this.lives);
        
        // Update progress bar
        const progress = Math.min(100, (this.score % 100));
        document.getElementById('progress').style.width = progress + '%';
        
        // Update table practice display
        this.updateTablesBadges();
    }
    
    updateTablesBadges() {
        const tablesEl = document.getElementById('practice-tables');
        tablesEl.innerHTML = '';
        
        for (let i = 1; i <= this.maxTable; i++) {
            const badge = document.createElement('span');
            badge.className = 'table-badge';
            badge.textContent = i + '×';
            
            // Highlight active tables (randomly for visual effect)
            if (Math.random() < 0.3) {
                badge.classList.add('active');
            }
            
            tablesEl.appendChild(badge);
        }
    }
    
    showWelcomeMessage() {
        const feedbackEl = document.getElementById('feedback');
        feedbackEl.className = 'feedback';
        feedbackEl.textContent = '🎮 Ready to practice multiplication? Go!';
    }
    
    endGame() {
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('best-streak').textContent = this.bestStreak;
        document.getElementById('problems-solved').textContent = this.problemsSolved;
        document.getElementById('game-over').classList.remove('hidden');
    }
    
    restart() {
        this.score = 0;
        this.streak = 0;
        this.lives = 3;
        this.level = 1;
        this.problemsSolved = 0;
        this.maxTable = 3;
        this.achievements = [];
        
        document.getElementById('game-over').classList.add('hidden');
        document.getElementById('achievements').innerHTML = '';
        
        this.generateProblem();
        this.updateDisplay();
        this.showWelcomeMessage();
    }
}

// Game functions for HTML onclick handlers
let game;

function checkAnswer() {
    game.checkAnswer();
}

function skipProblem() {
    game.skipProblem();
}

function restartGame() {
    game.restart();
}

function toggleInstructions() {
    const panel = document.getElementById('instructions-panel');
    panel.classList.toggle('hidden');
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    game = new MultiplicationGame();
    console.log('🎮 Multiplication Mastery loaded!');
});

// Handle keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.getElementById('instructions-panel').classList.add('hidden');
    }
});