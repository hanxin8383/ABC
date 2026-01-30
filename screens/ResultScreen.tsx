import React from 'react';
import { Button } from '../components/Button';
import { Word } from '../types';

interface ResultScreenProps {
  score: number;
  words: Word[];
  onRetry: () => void;
  onHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ score, words, onRetry, onHome }) => {
  const isPassed = score >= 60;

  return (
    <div className="flex flex-col h-full p-8 items-center justify-center text-center animate-fade-in">
      <div className={`w-32 h-32 rounded-full flex items-center justify-center text-4xl font-bold mb-6 shadow-xl ${isPassed ? 'bg-sage-500 text-white' : 'bg-red-400 text-white'}`}>
        {score}%
      </div>

      <h1 className="text-3xl font-bold text-sage-700 mb-2">
        {isPassed ? "Excellent Work!" : "Keep Going!"}
      </h1>
      
      <p className="text-text-main opacity-80 mb-8 max-w-xs">
        {isPassed 
          ? "You've mastered these words. They have been added to your collection." 
          : "Mastery requires patience. Review the words again to solidify your memory."}
      </p>

      {/* Logic Constraint: Retry is mandatory if failed. Home is only available if passed. */}
      {isPassed ? (
        <Button onClick={onHome} className="w-full shadow-lg shadow-sage-300/50">
          Finish Session
        </Button>
      ) : (
        <Button onClick={onRetry} variant="secondary" className="w-full">
          Try Again
        </Button>
      )}

      {!isPassed && (
        <div className="mt-8 w-full">
          <p className="text-sm text-gray-400 mb-4">Words to Review:</p>
          <div className="flex flex-wrap gap-2 justify-center">
             {words.map(w => (
               <span key={w.id} className="text-xs bg-beige-500 text-sage-700 px-3 py-1 rounded-full">
                 {w.englishWord}
               </span>
             ))}
          </div>
        </div>
      )}
    </div>
  );
};
