document.addEventListener('DOMContentLoaded', () => {
    // State variables
    let questionBank = [];
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOptions = new Set();
    let currentTopic = null;
    let isAnswerSubmitted = false;

    // DOM Elements
    const views = {
        loader: document.getElementById('loader'),
        selection: document.getElementById('assignment-selection'),
        quiz: document.getElementById('quiz-view'),
        results: document.getElementById('results-view')
    };

    const ui = {
        assignmentList: document.getElementById('assignment-list'),
        btnAllQuestions: document.getElementById('btn-all-questions'),
        progressBar: document.getElementById('progress-bar'),
        questionCounter: document.getElementById('question-counter'),
        scoreDisplay: document.getElementById('score-display'),
        questionText: document.getElementById('question-text'),
        multipleChoiceHint: document.getElementById('multiple-choice-hint'),
        optionsContainer: document.getElementById('options-container'),
        btnSubmit: document.getElementById('btn-submit'),
        btnNext: document.getElementById('btn-next'),
        feedbackContainer: document.getElementById('feedback-container'),
        feedbackIcon: document.getElementById('feedback-icon'),
        feedbackTitle: document.getElementById('feedback-title'),
        feedbackMessage: document.getElementById('feedback-message'),
        finalScore: document.getElementById('final-score'),
        resultsMessage: document.getElementById('results-message'),
        btnRetry: document.getElementById('btn-retry'),
        btnHome: document.getElementById('btn-home')
    };

    // Initialize App
    function init() {
        try {
            if (typeof questionBankData === 'undefined') {
                throw new Error('Question bank data not found. Please ensure data.js is loaded correctly.');
            }
            questionBank = questionBankData;
            renderAssignmentSelection();
        } catch (error) {
            console.error('Error loading data:', error);
            if (views.loader) {
                views.loader.innerHTML = `<p class="error" style="color:#ef4444;">${error.message}</p>`;
            }
        }
    }

    // View Management
    function showView(viewName) {
        Object.values(views).forEach(v => v.classList.add('hidden'));
        views[viewName].classList.remove('hidden');
    }

    // Render Home / Topic Selection
    function renderAssignmentSelection() {
        ui.assignmentList.innerHTML = '';
        
        questionBank.forEach((assignment, index) => {
            const card = document.createElement('div');
            card.className = 'assignment-card';
            card.innerHTML = `
                <h3>${assignment.assignment}</h3>
                <p>${assignment.questions.length} Questions</p>
            `;
            card.addEventListener('click', () => startQuiz(index));
            ui.assignmentList.appendChild(card);
        });

        ui.btnAllQuestions.addEventListener('click', () => startQuiz('all'));
        showView('selection');
    }

    // Start Quiz
    function startQuiz(topicIndex) {
        currentTopic = topicIndex;
        if (topicIndex === 'all') {
            currentQuestions = questionBank.flatMap(a => a.questions);
            // Optional: Shuffle questions here
            currentQuestions.sort(() => Math.random() - 0.5);
        } else {
            currentQuestions = [...questionBank[topicIndex].questions];
        }

        currentQuestionIndex = 0;
        score = 0;
        updateScoreDisplay();
        showView('quiz');
        renderQuestion();
    }

    // Helper to get correct option keys based on the messy answer string
    function getCorrectKeys(question) {
        const rawAnswer = question.answer;
        const matches = [...rawAnswer.matchAll(/\(([a-z])\)/gi)].map(m => m[1].toLowerCase());
        const optionKeys = Object.keys(question.options);
        
        return matches.map(m => {
            if (optionKeys.includes(m)) return m;
            // Map a->0, b->1, c->2 etc if literal letter is missing
            const index = m.charCodeAt(0) - 'a'.charCodeAt(0);
            if (index >= 0 && index < optionKeys.length) {
                return optionKeys[index];
            }
            return m; // fallback
        });
    }

    // Check if question is multiple choice
    function isMultipleChoice(question) {
        return getCorrectKeys(question).length > 1;
    }

    // Render Current Question
    function renderQuestion() {
        isAnswerSubmitted = false;
        selectedOptions.clear();
        ui.btnSubmit.disabled = true;
        ui.btnSubmit.classList.remove('hidden');
        ui.btnNext.classList.add('hidden');
        ui.feedbackContainer.classList.add('hidden');
        ui.optionsContainer.innerHTML = '';

        const question = currentQuestions[currentQuestionIndex];
        const isMulti = isMultipleChoice(question);

        ui.questionText.textContent = question.question_text;
        
        if (isMulti) {
            ui.multipleChoiceHint.classList.remove('hidden');
        } else {
            ui.multipleChoiceHint.classList.add('hidden');
        }

        // Update Progress
        const progress = (currentQuestionIndex / currentQuestions.length) * 100;
        ui.progressBar.style.width = `${progress}%`;
        ui.questionCounter.textContent = `Question ${currentQuestionIndex + 1}/${currentQuestions.length}`;

        // Render Options
        Object.entries(question.options).forEach(([key, text]) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.dataset.key = key;
            
            optionDiv.innerHTML = `
                <div class="option-letter">${key}</div>
                <div class="option-text">${text}</div>
            `;

            optionDiv.addEventListener('click', () => handleOptionClick(optionDiv, key, isMulti));
            ui.optionsContainer.appendChild(optionDiv);
        });
    }

    // Handle Option Selection
    function handleOptionClick(optionDiv, key, isMulti) {
        if (isAnswerSubmitted) return;

        if (isMulti) {
            if (selectedOptions.has(key)) {
                selectedOptions.delete(key);
                optionDiv.classList.remove('selected');
            } else {
                selectedOptions.add(key);
                optionDiv.classList.add('selected');
            }
        } else {
            // Single choice
            selectedOptions.clear();
            selectedOptions.add(key);
            
            // Remove selected from all
            document.querySelectorAll('.option').forEach(el => el.classList.remove('selected'));
            optionDiv.classList.add('selected');
        }

        ui.btnSubmit.disabled = selectedOptions.size === 0;
    }

    // Submit Answer Logic
    ui.btnSubmit.addEventListener('click', () => {
        if (selectedOptions.size === 0 || isAnswerSubmitted) return;
        isAnswerSubmitted = true;
        ui.btnSubmit.disabled = true;

        const question = currentQuestions[currentQuestionIndex];
        const correctKeys = getCorrectKeys(question);
        
        // Convert Sets/Arrays to sorted strings for easy comparison
        const selectedArr = Array.from(selectedOptions).sort();
        const correctArr = [...correctKeys].sort();
        
        const isCorrect = JSON.stringify(selectedArr) === JSON.stringify(correctArr);

        if (isCorrect) {
            score++;
            updateScoreDisplay();
        }

        showFeedback(isCorrect, correctKeys, question.options);
        
        // Mark UI options
        document.querySelectorAll('.option').forEach(el => {
            el.classList.add('disabled');
            const key = el.dataset.key;
            
            if (correctKeys.includes(key)) {
                el.classList.add('correct-option');
            } else if (selectedOptions.has(key)) {
                el.classList.add('wrong-option');
            }
        });

        ui.btnSubmit.classList.add('hidden');
        ui.btnNext.classList.remove('hidden');
    });

    // Update Score UI
    function updateScoreDisplay() {
        ui.scoreDisplay.textContent = `Score: ${score}`;
    }

    // Show Feedback Box
    function showFeedback(isCorrect, correctKeys, optionsMap) {
        ui.feedbackContainer.className = `feedback-container ${isCorrect ? 'correct' : 'wrong'}`;
        
        if (isCorrect) {
            ui.feedbackIcon.textContent = '✅';
            ui.feedbackTitle.textContent = 'Correct!';
            ui.feedbackMessage.textContent = 'Great job! Your answer is spot on.';
        } else {
            ui.feedbackIcon.textContent = '❌';
            ui.feedbackTitle.textContent = 'Incorrect';
            
            // Build the correct answer explanation
            const correctTexts = correctKeys.map(k => `(${k}) ${optionsMap[k] || ''}`).join('<br>');
            ui.feedbackMessage.innerHTML = `<strong>The correct answer is:</strong><br>${correctTexts}`;
        }
    }

    // Next Question or Results
    ui.btnNext.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            renderQuestion();
        } else {
            showResults();
        }
    });

    // Show Results View
    function showResults() {
        ui.progressBar.style.width = '100%';
        showView('results');

        const percentage = Math.round((score / currentQuestions.length) * 100);
        ui.finalScore.textContent = `${percentage}%`;
        
        // Update circle gradient based on score
        const circle = document.querySelector('.score-circle');
        circle.style.background = `radial-gradient(circle, var(--glass-bg) 60%, transparent 61%), 
                                   conic-gradient(var(--accent-primary) ${percentage}%, rgba(255,255,255,0.1) 0%)`;

        let msg = '';
        if (percentage === 100) msg = 'Perfect! You are a Blockchain Master! 🏆';
        else if (percentage >= 80) msg = 'Excellent work! You have a great understanding. 🌟';
        else if (percentage >= 60) msg = 'Good job! A little more practice and you will be perfect. 👍';
        else msg = 'Keep practicing! Review the concepts and try again. 📚';
        
        ui.resultsMessage.textContent = msg;
    }

    // Event Listeners for Results actions
    ui.btnRetry.addEventListener('click', () => startQuiz(currentTopic));
    ui.btnHome.addEventListener('click', renderAssignmentSelection);

    // Boot
    init();
});
