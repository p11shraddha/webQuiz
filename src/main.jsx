import { createRoot } from 'react-dom/client';
import { useState } from 'react';

function Quiz() {
  // Questions and answers data
  const questions = [
    {
      questionText: 'What is the capital of France?',
      options: ['Paris', 'Berlin', 'Madrid', 'Lisbon'],
      correctAnswer: 'Paris'
    },
    {
      questionText: 'Which planet is known as the Red Planet?',
      options: ['Earth', 'Mars', 'Jupiter', 'Saturn'],
      correctAnswer: 'Mars'
    },
    {
      questionText: 'Who wrote "Hamlet"?',
      options: ['Shakespeare', 'Dickens', 'Austen', 'Hemingway'],
      correctAnswer: 'Shakespeare'
    }
  ];

  // State for selected answers
  const [selectedAnswers, setSelectedAnswers] = useState(Array(questions.length).fill(null));
  const [score, setScore] = useState(null);

  // Handle answer change
  const handleAnswerChange = (e, index) => {
    const updatedAnswers = [...selectedAnswers];
    updatedAnswers[index] = e.target.value;
    setSelectedAnswers(updatedAnswers);
  };

  // Calculate score
  const calculateScore = () => {
    const totalScore = selectedAnswers.reduce((score, answer, index) => {
      return answer === questions[index].correctAnswer ? score + 1 : score;
    }, 0);
    setScore(totalScore);
  };

  return (
    <div>
      <h1>Quiz</h1>
      <form>
        {questions.map((question, index) => (
          <div key={index} className="question">
            <h2>{question.questionText}</h2>
            {question.options.map((option, optionIndex) => (
              <div key={optionIndex}>
                <input
                  type="radio"
                  id={`q${index}-option${optionIndex}`}
                  name={`q${index}`}
                  value={option}
                  checked={selectedAnswers[index] === option}
                  onChange={(e) => handleAnswerChange(e, index)}
                />
                <label htmlFor={`q${index}-option${optionIndex}`}>{option}</label>
              </div>
            ))}
          </div>
        ))}
        <button type="button" onClick={calculateScore}>Submit</button>
      </form>

      {score !== null && (
        <div>
          <h2>Your Score: {score}/{questions.length}</h2>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<Quiz />);
