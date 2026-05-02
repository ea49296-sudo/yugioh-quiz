// ─────────────────────────────────────────────
// Single-page app navigation — uses data- attributes
// to know which section to show
// ─────────────────────────────────────────────
function showSection(btn) {
    // Read the data-target attribute from the clicked button
    const target = btn.dataset.target;
  
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
      section.style.display = 'none';
    });
  
    // Show the target section
    document.getElementById(target).style.display = 'flex';
  
    // If navigating to quiz, mount the React app
    if (target === 'quiz') {
      mountQuiz();
    }
  
    // Scroll to top on section change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  // ─────────────────────────────────────────────
  // Scroll behaviour — show/hide back to top button
  // ─────────────────────────────────────────────
  window.onscroll = function () {
    const btn = document.getElementById('back-to-top');
    // Show button when scrolled more than 200px
    if (window.scrollY > 200) {
      btn.style.display = 'block';
    } else {
      btn.style.display = 'none';
    }
  
    // Detect when user scrolls to bottom of page
    if (window.scrollY + window.innerHeight >= document.body.offsetHeight - 10) {
      console.log('Reached the bottom of the page');
    }
  };
  
  // ─────────────────────────────────────────────
  // Yu-Gi-Oh quiz questions
  // ─────────────────────────────────────────────
  const QUESTIONS = [
    {
      question: "What is the maximum number of cards allowed in a Yu-Gi-Oh deck?",
      answers: ["40", "60", "80", "100"],
      correct: 1,
    },
    {
      question: "What does 'ATK' stand for on a monster card?",
      answers: ["Ability", "Attack", "Action", "Armor"],
      correct: 1,
    },
    {
      question: "Which card type can only be played from the hand during the opponent's turn?",
      answers: ["Spell Card", "Trap Card", "Monster Card", "Ritual Card"],
      correct: 1,
    },
    {
      question: "What is the name of the main character in the original Yu-Gi-Oh anime?",
      answers: ["Kaiba", "Joey", "Yugi Muto", "Marik"],
      correct: 2,
    },
    {
      question: "Which of these is considered the most iconic card in Yu-Gi-Oh?",
      answers: ["Blue-Eyes White Dragon", "Dark Magician", "Exodia", "Red-Eyes Black Dragon"],
      correct: 0,
    },
    {
      question: "How many pieces make up Exodia?",
      answers: ["3", "4", "5", "6"],
      correct: 2,
    },
    {
      question: "What type of card is 'Dark Hole'?",
      answers: ["Monster", "Trap", "Spell", "Fusion"],
      correct: 2,
    },
    {
      question: "What is the minimum number of cards in a Yu-Gi-Oh deck?",
      answers: ["20", "30", "40", "50"],
      correct: 2,
    },
  ];
  
  // ─────────────────────────────────────────────
  // React Quiz Component
  // ─────────────────────────────────────────────
  function QuizApp() {
    const [currentQ, setCurrentQ] = React.useState(0);
    const [score, setScore] = React.useState(0);
    const [selected, setSelected] = React.useState(null);
    const [finished, setFinished] = React.useState(false);
  
    const question = QUESTIONS[currentQ];
  
    const handleAnswer = (index) => {
      if (selected !== null) return; // prevent double clicking
      setSelected(index);
  
      const isCorrect = index === question.correct;
      if (isCorrect) setScore(score + 1);
  
      // Move to next question after a short delay
      setTimeout(() => {
        if (currentQ + 1 < QUESTIONS.length) {
          setCurrentQ(currentQ + 1);
          setSelected(null);
        } else {
          setFinished(true);
          // Show final score on leaderboard
          document.getElementById('final-score-text').textContent =
            `You scored ${isCorrect ? score + 1 : score} out of ${QUESTIONS.length}!`;
        }
      }, 1000);
    };
  
    const handlePlayAgain = () => {
      setCurrentQ(0);
      setScore(0);
      setSelected(null);
      setFinished(false);
    };
  
    const handleLeaderboard = () => {
      document.getElementById('final-score-text').textContent =
        `You scored ${score} out of ${QUESTIONS.length}!`;
      document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
      document.getElementById('leaderboard').style.display = 'flex';
    };
  
    // Ternary operator — show win screen if finished, otherwise show question
    return finished ? (
      <div className="win-screen">
        <div className="win-emoji">
          {score >= 6 ? '🏆' : score >= 4 ? '😊' : '😅'}
        </div>
        <div className="win-title">
          {score >= 6 ? 'Duel Master!' : score >= 4 ? 'Good Duelist!' : 'Keep Practicing!'}
        </div>
        <div className="win-sub">You scored {score} out of {QUESTIONS.length}</div>
        <button className="btn" onClick={handlePlayAgain}>
          Play Again
        </button>
        <br /><br />
        <button className="btn-back" onClick={handleLeaderboard}>
          View Leaderboard
        </button>
      </div>
    ) : (
      <div style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
        {/* Score bar */}
        <div className="score-bar">
          <span className="score-text">⭐ Score: {score}</span>
          <span className="progress">Question {currentQ + 1} / {QUESTIONS.length}</span>
        </div>
  
        {/* Question card */}
        <div className="quiz-card" key={currentQ}>
          <div className="question-number">Question {currentQ + 1}</div>
          <div className="question-text">{question.question}</div>
  
          <div className="answers">
            {question.answers.map((answer, index) => {
              // Dynamically add correct/incorrect class based on selection
              let className = 'answer-btn';
              if (selected !== null) {
                if (index === question.correct) className += ' correct';
                else if (index === selected) className += ' incorrect';
              }
              return (
                <button
                  key={index}
                  className={className}
                  onClick={() => handleAnswer(index)}
                >
                  {answer}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
  
  // Mount the React component into the #react-root div
  function mountQuiz() {
    const root = ReactDOM.createRoot(document.getElementById('react-root'));
    root.render(<QuizApp />);
  }