import React, { useState } from 'react';
import { Word } from '../types';
import { Button } from '../components/Button';
import { speakText } from '../services/ttsService';
import { getWordDeepDive } from '../services/geminiService';

interface LearningScreenProps {
  words: Word[];
  onFinishLearning: () => void;
}

export const LearningScreen: React.FC<LearningScreenProps> = ({ words, onFinishLearning }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const currentWord = words[currentIndex];
  const isLast = currentIndex === words.length - 1;

  const handleNext = () => {
    if (isLast) {
      onFinishLearning();
    } else {
      setIsRevealed(false);
      setAiInsight(null);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(currentWord.englishWord);
  };
  
  const handleSpeakExample = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(currentWord.englishExample);
  };

  const handleAiDeepDive = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (aiInsight) return; // Already fetched
    setIsLoadingAi(true);
    const text = await getWordDeepDive(currentWord.englishWord);
    setAiInsight(text);
    setIsLoadingAi(false);
  };

  return (
    <div className="flex flex-col h-full p-6 relative">
      {/* Progress Indicator */}
      <div className="absolute top-6 left-0 w-full px-6 flex justify-between items-center text-sm font-bold text-sage-500">
        <span>Word {currentIndex + 1}/{words.length}</span>
        <button className="text-gray-400" onClick={onFinishLearning}>Skip (Debug)</button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center mt-8">
        {/* Card */}
        <div 
          onClick={() => setIsRevealed(true)}
          className="w-full bg-white rounded-3xl shadow-xl shadow-sage-100 p-8 text-center cursor-pointer transition-all duration-300 hover:scale-[1.02] border border-white"
        >
          <h2 className="text-4xl font-bold text-sage-700 mb-2">{currentWord.englishWord}</h2>
          
          <div className="flex items-center justify-center space-x-2 mb-6">
            <span className="text-gray-400 font-mono">{currentWord.phonetic}</span>
            <button 
              onClick={handleSpeak}
              className="p-2 rounded-full bg-beige-300 hover:bg-beige-500 text-sage-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </button>
          </div>

          <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isRevealed ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0'}`}>
            <h3 className="text-2xl text-text-main font-bold mb-4">{currentWord.chineseDefinition}</h3>
            
            <div className="text-left bg-beige-100 p-4 rounded-xl mb-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                 <p className="text-sage-700 italic flex-1">"{currentWord.englishExample}"</p>
                 <button 
                  onClick={handleSpeakExample}
                  className="p-1.5 rounded-full bg-white/60 hover:bg-white text-sage-600 transition-colors flex-shrink-0 shadow-sm"
                  title="Listen to example"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-500 text-sm">{currentWord.chineseExample}</p>
            </div>

            {/* AI Insight Section */}
            <div className="mt-4 border-t border-dashed border-sage-300 pt-4">
               {aiInsight ? (
                 <p className="text-sm text-sage-700 bg-white p-3 rounded-lg shadow-inner">{aiInsight}</p>
               ) : (
                 <button 
                  onClick={handleAiDeepDive}
                  disabled={isLoadingAi}
                  className="text-xs text-sage-500 hover:text-sage-700 underline flex items-center justify-center w-full"
                 >
                   {isLoadingAi ? "Asking Gemini..." : "✨ Ask AI for a fun fact"}
                 </button>
               )}
            </div>
          </div>
          
          {!isRevealed && (
            <div className="mt-8 text-sm text-gray-400 animate-pulse">
              Tap card to reveal definition
            </div>
          )}
        </div>
      </div>

      <div className="mt-8">
        <Button 
          onClick={handleNext} 
          disabled={!isRevealed}
          className={`w-full transition-opacity duration-300 ${isRevealed ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          {isLast ? "Start Quiz" : "Next Word"}
        </Button>
      </div>
    </div>
  );
};