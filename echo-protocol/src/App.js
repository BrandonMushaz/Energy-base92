import React, { useState, useEffect } from 'react';
import { cases, endings, initialGameState } from './gameData';
import MainMenu from './components/MainMenu';
import CaseIntro from './components/CaseIntro';
import EchoViewer from './components/EchoViewer';
import DecisionScreen from './components/DecisionScreen';
import CaseResults from './components/CaseResults';
import EndingScreen from './components/EndingScreen';
import HUD from './components/HUD';

function App() {
  const [gameState, setGameState] = useState(initialGameState);
  const [screen, setScreen] = useState('menu');
  const [currentCase, setCurrentCase] = useState(null);
  const [currentEcho, setCurrentEcho] = useState(null);
  const [viewedEchoes, setViewedEchoes] = useState([]);
  const [selectedDecision, setSelectedDecision] = useState(null);

  const startGame = () => {
    setGameState(initialGameState);
    setScreen('caseIntro');
    setCurrentCase(cases[0]);
    setViewedEchoes([]);
  };

  const viewEcho = (echo) => {
    setCurrentEcho(echo);
    setScreen('echoViewer');
    if (!viewedEchoes.find(e => e.id === echo.id)) {
      setViewedEchoes([...viewedEchoes, echo]);
    }
  };

  const returnToCase = () => {
    setCurrentEcho(null);
    setScreen('decision');
  };

  const makeDecision = (echo) => {
    setSelectedDecision(echo);
    
    const newGameState = {
      ...gameState,
      reputation: gameState.reputation + (echo.consequences.reputation || 0),
      completedCases: [...gameState.completedCases, {
        caseId: currentCase.id,
        decision: echo.id,
        consequences: echo.consequences
      }]
    };

    setGameState(newGameState);
    setScreen('caseResults');
  };

  const nextCase = () => {
    const nextCaseIndex = gameState.completedCases.length;
    
    if (nextCaseIndex < cases.length) {
      setCurrentCase(cases[nextCaseIndex]);
      setViewedEchoes([]);
      setSelectedDecision(null);
      setScreen('caseIntro');
    } else {
      determineEnding();
    }
  };

  const determineEnding = () => {
    let ending = endings[0];
    
    if (gameState.reputation >= 10 && gameState.majorLies === 0) {
      ending = endings.find(e => e.id === 'truth_preserved');
    } else if (gameState.reputation < -10) {
      ending = endings.find(e => e.id === 'system_collapse');
    } else {
      ending = endings.find(e => e.id === 'justice_rewritten');
    }
    
    setGameState({ ...gameState, unlockedEnding: ending });
    setScreen('ending');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'menu':
        return <MainMenu onStart={startGame} />;
      
      case 'caseIntro':
        return (
          <CaseIntro 
            case={currentCase} 
            onContinue={() => setScreen('decision')} 
          />
        );
      
      case 'echoViewer':
        return (
          <EchoViewer 
            echo={currentEcho} 
            onComplete={returnToCase} 
          />
        );
      
      case 'decision':
        return (
          <DecisionScreen 
            case={currentCase}
            viewedEchoes={viewedEchoes}
            onViewEcho={viewEcho}
            onMakeDecision={makeDecision}
          />
        );
      
      case 'caseResults':
        return (
          <CaseResults 
            case={currentCase}
            decision={selectedDecision}
            gameState={gameState}
            onContinue={nextCase}
          />
        );
      
      case 'ending':
        return (
          <EndingScreen 
            ending={gameState.unlockedEnding}
            gameState={gameState}
            onRestart={startGame}
          />
        );
      
      default:
        return <MainMenu onStart={startGame} />;
    }
  };

  return (
    <div className="min-h-screen bg-cyber-darker text-white overflow-hidden">
      {screen !== 'menu' && screen !== 'ending' && (
        <HUD gameState={gameState} currentCase={currentCase} />
      )}
      {renderScreen()}
    </div>
  );
}

export default App;
