import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { HomeScreen } from './screens/HomeScreen';
import { LearningScreen } from './screens/LearningScreen';
import { QuizScreen } from './screens/QuizScreen';
import { ResultScreen } from './screens/ResultScreen';
import { AppView, Word } from './types';
import { getDailyWords, saveSession } from './services/storageService';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [sessionWords, setSessionWords] = useState<Word[]>([]);
  const [lastScore, setLastScore] = useState(0);

  // Start a new session
  const startSession = () => {
    const words = getDailyWords();
    if (words.length === 0) {
      alert("You have learned all available words! (Reset data to play again)");
      return;
    }
    setSessionWords(words);
    setView(AppView.LEARNING);
  };

  // Transition: Learning -> Quiz
  const finishLearning = () => {
    setView(AppView.QUIZ);
  };

  // Transition: Quiz -> Result
  const finishQuiz = (score: number) => {
    setLastScore(score);
    setView(AppView.RESULT);
  };

  // Logic: Retry (< 60%)
  const handleRetry = () => {
    // Reset view to Learning with SAME words (do not fetch new ones)
    setView(AppView.LEARNING);
  };

  // Logic: Success (>= 60%)
  const handleSuccessHome = () => {
    // Save to DB
    const wordIds = sessionWords.map(w => w.id);
    saveSession(wordIds, lastScore);
    setView(AppView.HOME);
  };

  return (
    <Layout>
      {view === AppView.HOME && (
        <HomeScreen onStart={startSession} />
      )}
      
      {view === AppView.LEARNING && (
        <LearningScreen 
          words={sessionWords} 
          onFinishLearning={finishLearning} 
        />
      )}

      {view === AppView.QUIZ && (
        <QuizScreen 
          words={sessionWords} 
          onFinishQuiz={finishQuiz} 
        />
      )}

      {view === AppView.RESULT && (
        <ResultScreen 
          score={lastScore} 
          words={sessionWords} 
          onRetry={handleRetry} 
          onHome={handleSuccessHome} 
        />
      )}
    </Layout>
  );
};

export default App;
