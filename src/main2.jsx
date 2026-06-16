import { createRoot } from 'react-dom/client';
import { useState } from 'react';

function Quiz() {
  const questions = [
    {
      questionText: 'What is the capital of France?',
      options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
      correctAnswer: 'Paris',
    },
    {
      questionText: 'What is the largest planet in our solar system?',
      options: ['Earth', 'Jupiter', 'Saturn', 'Mars'],
      correctAnswer: 'Jupiter',
    },
    {
      questionText: 'Which programming language is primarily used for web development?',
      options: ['Python', 'Java', 'JavaScript', 'C++'],
      correctAnswer: 'JavaScript',
    },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(''));
  const [score, setScore] = useState(null);

  const handleOptionChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateScore();
    }
  };

  const calculateScore = () => {
    const totalScore = answers.reduce((score, answer, index) => {
      return answer === questions[index].correctAnswer ? score + 1 : score;
    }, 0);
    setScore(totalScore);
  };

  return (
    <div>
      <h1>React Quiz</h1>
      {score === null ? (
        <div>
          <h3>{questions[currentQuestionIndex].questionText}</h3>
          {questions[currentQuestionIndex].options.map((option, optionIndex) => (
            <label key={optionIndex}>
              <input
                type="radio"
                name={`question${currentQuestionIndex}`}
                value={option}
                checked={answers[currentQuestionIndex] === option}
                onChange={() => handleOptionChange(currentQuestionIndex, option)}
              />
              {option}
            </label>
          ))}
          <div>
            <button onClick={nextQuestion}>
              {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Submit'}
            </button>
          </div>
        </div>
      ) : (
        <h2>Your Score: {score} out of {questions.length}</h2>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<Quiz />);
