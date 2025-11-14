import React from 'react';

function HUD({ gameState, currentCase }) {
  const getReputationColor = () => {
    if (gameState.reputation >= 10) return 'text-green-400';
    if (gameState.reputation <= -10) return 'text-red-400';
    return 'text-yellow-400';
  };

  const getReputationLabel = () => {
    if (gameState.reputation >= 15) return 'EXEMPLARY';
    if (gameState.reputation >= 10) return 'TRUSTED';
    if (gameState.reputation >= 0) return 'NEUTRAL';
    if (gameState.reputation >= -10) return 'QUESTIONABLE';
    return 'COMPROMISED';
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-80 border-b border-cyber-blue backdrop-blur-sm">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Left: Case Info */}
        <div className="flex items-center space-x-6">
          <div className="text-cyber-blue font-mono font-bold text-lg">
            ECHO PROTOCOL
          </div>
          {currentCase && (
            <div className="text-gray-300 font-mono text-sm">
              <span className="text-cyber-purple">CASE {currentCase.id}:</span> {currentCase.title}
            </div>
          )}
        </div>

        {/* Right: Stats */}
        <div className="flex items-center space-x-8">
          {/* Cases Completed */}
          <div className="text-center">
            <div className="text-xs text-gray-500 font-mono">CASES</div>
            <div className="text-lg font-bold text-cyber-blue font-mono">
              {gameState.completedCases.length}/3
            </div>
          </div>

          {/* Reputation */}
          <div className="text-center">
            <div className="text-xs text-gray-500 font-mono">REPUTATION</div>
            <div className={`text-lg font-bold font-mono ${getReputationColor()}`}>
              {getReputationLabel()}
            </div>
          </div>

          {/* Reputation Score */}
          <div className="text-center">
            <div className="text-xs text-gray-500 font-mono">SCORE</div>
            <div className={`text-lg font-bold font-mono ${getReputationColor()}`}>
              {gameState.reputation > 0 ? '+' : ''}{gameState.reputation}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HUD;
