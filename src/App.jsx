import React, { useState, useEffect } from 'react';
import './index.css';
import questionsData from './data/questions-2026.json';
import candidatesData from './data/candidats-2026-rennes.json';
import { prepareQuestionPool } from './utils/selection';
import Intro from './components/Intro';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';

function App() {
  const [step, setStep] = useState('intro'); // 'intro', 'main'
  const [activeTab, setActiveTab] = useState('quiz'); // 'quiz', 'results'
  const [questionPool, setQuestionPool] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});

  // Initialiser le pool de questions au démarrage
  useEffect(() => {
    if (step === 'main' && questionPool.length === 0) {
      const pool = prepareQuestionPool(questionsData);
      setQuestionPool(pool);
    }
  }, [step]);

  const handleStart = () => {
    setStep('main');
    setActiveTab('quiz');
  };

  const handleAnswer = (questionId, value) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: value }));
    if (currentIdx < questionPool.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setActiveTab('results');
    }
  };

  const handleReset = () => {
    setUserAnswers({});
    setCurrentIdx(0);
    setQuestionPool(prepareQuestionPool(questionsData));
    setStep('intro');
  };

  if (step === 'intro') {
    return (
      <div className="container">
        <Intro onStart={handleStart} />
        <footer className="footer">
          <p>Application locale Rennes 2026 - Plateforme neutre et transparente</p>
        </footer>
      </div>
    );
  }

  return (
    <div className="container">
      <nav className="tabs">
        <button
          className={activeTab === 'quiz' ? 'active' : ''}
          onClick={() => setActiveTab('quiz')}
        >
          Questionnaire
        </button>
        <button
          className={activeTab === 'results' ? 'active' : ''}
          onClick={() => setActiveTab('results')}
        >
          Résultats ({Object.keys(userAnswers).length})
        </button>
      </nav>

      <main>
        {activeTab === 'quiz' && questionPool.length > 0 && (
          <Questionnaire
            question={questionPool[currentIdx]}
            onAnswer={handleAnswer}
            onViewResults={() => setActiveTab('results')}
            progress={`${currentIdx + 1} / ${questionPool.length}`}
          />
        )}
        {activeTab === 'results' && (
          <Results
            questions={questionPool.slice(0, currentIdx + (Object.keys(userAnswers).length > currentIdx ? 1 : 0))}
            userAnswers={userAnswers}
            candidates={candidatesData}
            onReset={handleReset}
            isPartial={Object.keys(userAnswers).length < questionPool.length}
          />
        )}
      </main>

      <footer className="footer">
        <p>Positions mises à jour en temps réel après chaque réponse.</p>
      </footer>
    </div>
  );
}

export default App;
