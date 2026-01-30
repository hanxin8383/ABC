import React, { useState } from 'react';
import { Word, QuizState } from '../types';
import { Button } from '../components/Button';

interface QuizScreenProps {
  words: Word[];
  onFinishQuiz: (score: number) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ words, onFinishQuiz }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [state, setState] = useState<QuizState>(QuizState.IDLE);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentWord = words[currentIndex];
  const isLast = currentIndex === words.length - 1;

  const handleOptionClick = (index: number) => {
    if (state !== QuizState.IDLE) return; // Prevent double clicking

    setSelectedOption(index);
    const isCorrect = index === currentWord.correctOptionIndex;

    if (isCorrect) {
      setState(QuizState.CORRECT);
      setScore(prev => prev + 10);
    } else {
      setState(QuizState.WRONG);
    }

    // Auto advance after short delay
    setTimeout(() => {
      if (isLast) {
        // Must pass the FINAL score, including this question
        onFinishQuiz(score + (isCorrect ? 10 : 0));
      } else {
        setState(QuizState.IDLE);
        setSelectedOption(null);
        setCurrentIndex(prev => prev + 1);
      }
    }, 1500);
  };

  const getOptionStyle = (index: number) => {
    if (state === QuizState.IDLE) {
      return "bg-white border-sage-100 hover:bg-beige-100";
    }

    // Reveal correct answer logic
    if (index === currentWord.correctOptionIndex) {
      return "bg-green-100 border-green-400 text-green-800 shadow-none"; // Always show green for correct
    }

    if (index === selectedOption && state === QuizState.WRONG) {
      return "bg-red-100 border-red-400 text-red-800 shadow-none";
    }

    return "bg-gray-50 opacity-50 border-transparent";
  };

  return (
    <div className="flex flex-col h-full p-6">
      <div className="mb-6 flex justify-between items-center">
        <span className="text-sm font-bold text-sage-500">Quiz {currentIndex + 1}/{words.length}</span>
        <span className="text-sm font-bold text-sage-500">Score: {score}</span>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="mb-10 p-6 bg-white rounded-2xl shadow-sm border border-sage-100 text-center">
          <h2 className="text-xl text-sage-700 font-medium leading-relaxed">
            {currentWord.quizQuestion}
          </h2>
        </div>

        <div className="space-y-4">
          {currentWord.quizOptions.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              disabled={state !== QuizState.IDLE}
              className={`w-full p-4 rounded-xl border-2 text-lg font-medium transition-all duration-200 ${getOptionStyle(idx)}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      
      {state === QuizState.CORRECT && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full shadow-lg animate-bounce">
          Correct!
        </div>
      )}
    </div>
  );
};
