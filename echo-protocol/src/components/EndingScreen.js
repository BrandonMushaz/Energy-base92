import React, { useState, useEffect } from 'react';

function EndingScreen({ ending, gameState, onRestart }) {
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowDetails(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const getEndingColor = () => {
    switch (ending.id) {
      case 'truth_preserved':
        return 'from-green-500 to-blue-500';
      case 'justice_rewritten':
        return 'from-yellow-500 to-orange-500';
      case 'system_collapse':
        return 'from-red-500 to-purple-500';
      default:
        return 'from-cyber-blue to-cyber-purple';
    }
  };

  const getEndingIcon = () => {
    switch (ending.id) {
      case 'truth_preserved':
        return '⚖️';
      case 'justice_rewritten':
        return '🎭';
      case 'system_collapse':
        return '💥';
      default:
        return '🔍';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyber-darker via-black to-cyber-dark px-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #00d4ff 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          animation: 'pulse 4s ease-in-out infinite'
        }}></div>
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        {/* Ending Title */}
        <div className="text-center mb-12">
          <div className="text-8xl mb-6 animate-bounce">
            {getEndingIcon()}
          </div>
          
          <div className="inline-block px-6 py-2 bg-white bg-opacity-10 border border-white rounded-full mb-6">
            <span className="text-white font-mono font-bold">PROTOCOL COMPLETE</span>
          </div>

          <h1 className={`text-6xl font-bold mb-6 font-mono bg-gradient-to-r ${getEndingColor()} bg-clip-text text-transparent`}
              style={{
                textShadow: '0 0 40px rgba(255,255,255,0.5)',
              }}>
            {ending.title.toUpperCase()}
          </h1>
        </div>

        {/* Ending Description */}
        {showDetails && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-black bg-opacity-80 border-2 border-white rounded-lg p-8">
              <p className="text-white font-mono text-2xl leading-relaxed text-center">
                {ending.description}
              </p>
            </div>

            {/* Final Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-cyber-blue to-cyber-purple p-6 rounded-lg text-center">
                <div className="text-gray-200 font-mono text-sm mb-2">CASES SOLVED</div>
                <div className="text-5xl font-bold text-white font-mono">
                  {gameState.completedCases.length}
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyber-purple to-cyber-pink p-6 rounded-lg text-center">
                <div className="text-gray-200 font-mono text-sm mb-2">FINAL REPUTATION</div>
                <div className={`text-5xl font-bold font-mono ${
                  gameState.reputation >= 10 ? 'text-green-300' :
                  gameState.reputation <= -10 ? 'text-red-300' :
                  'text-yellow-300'
                }`}>
                  {gameState.reputation > 0 ? '+' : ''}{gameState.reputation}
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyber-pink to-red-500 p-6 rounded-lg text-center">
                <div className="text-gray-200 font-mono text-sm mb-2">ENDING TYPE</div>
                <div className="text-3xl font-bold text-white font-mono mt-2">
                  {ending.id === 'truth_preserved' ? 'HONEST' :
                   ending.id === 'justice_rewritten' ? 'PRAGMATIC' :
                   'CHAOTIC'}
                </div>
              </div>
            </div>

            {/* Case Summary */}
            <div className="bg-black bg-opacity-60 border border-cyber-blue rounded-lg p-6">
              <h3 className="text-2xl font-bold text-cyber-blue mb-4 font-mono">
                YOUR DECISIONS:
              </h3>
              <div className="space-y-3">
                {gameState.completedCases.map((completedCase, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-cyber-dark rounded">
                    <span className="text-white font-mono">
                      Case {completedCase.caseId}: {completedCase.decision}
                    </span>
                    <span className={`font-mono font-bold ${
                      completedCase.consequences.reputation > 0 ? 'text-green-400' :
                      completedCase.consequences.reputation < 0 ? 'text-red-400' :
                      'text-gray-400'
                    }`}>
                      {completedCase.consequences.reputation > 0 ? '+' : ''}
                      {completedCase.consequences.reputation}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Philosophical Quote */}
            <div className="bg-gradient-to-r from-cyber-purple to-cyber-pink p-8 rounded-lg border border-cyber-purple text-center">
              <p className="text-white font-mono text-xl italic mb-4">
                {ending.id === 'truth_preserved' && '"The truth may hurt, but lies destroy."'}
                {ending.id === 'justice_rewritten' && '"Sometimes the best truth is the one we choose to believe."'}
                {ending.id === 'system_collapse' && '"When the system is broken, chaos is the only honest answer."'}
              </p>
              <p className="text-gray-300 font-mono text-sm">
                - Echo Protocol Archives
              </p>
            </div>

            {/* Restart Button */}
            <div className="text-center pt-6">
              <button
                onClick={onRestart}
                className="px-12 py-4 bg-white text-black font-bold font-mono text-xl rounded-lg hover:bg-cyber-blue transition-all duration-300 hover:scale-105"
                style={{
                  boxShadow: '0 0 40px rgba(255,255,255,0.5)'
                }}
              >
                RESTART PROTOCOL
              </button>
              <p className="mt-4 text-gray-500 font-mono text-sm">
                Try different choices to unlock all endings
              </p>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.2; }
        }
      `}</style>
    </div>
  );
}

export default EndingScreen;
