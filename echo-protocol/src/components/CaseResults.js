import React, { useState, useEffect } from 'react';

function CaseResults({ case: caseData, decision, gameState, onContinue }) {
  const [showImpact, setShowImpact] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowImpact(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const reputationChange = decision.consequences.reputation;
  const isLastCase = gameState.completedCases.length >= 3;

  return (
    <div className="min-h-screen pt-20 pb-12 px-8 bg-gradient-to-br from-cyber-darker via-black to-cyber-dark">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-6 py-2 bg-green-500 bg-opacity-20 border border-green-500 rounded-full mb-4">
            <span className="text-green-400 font-mono font-bold">✓ REPORT SUBMITTED</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 font-mono">
            CASE CLOSED
          </h1>
          <p className="text-xl text-gray-400 font-mono">{caseData.title}</p>
        </div>

        {/* Decision Summary */}
        <div className="bg-black bg-opacity-80 border-2 border-cyber-blue rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-cyber-blue mb-4 font-mono">
            YOUR OFFICIAL CONCLUSION:
          </h2>
          <p className="text-white font-mono text-xl mb-6 leading-relaxed">
            {decision.conclusion}
          </p>
          
          <div className="border-t border-gray-700 pt-6">
            <h3 className="text-lg font-bold text-gray-400 mb-3 font-mono">
              SELECTED ECHO:
            </h3>
            <p className="text-cyber-purple font-mono">{decision.title}</p>
            <p className="text-gray-500 font-mono text-sm mt-1">Source: {decision.source}</p>
          </div>
        </div>

        {/* Impact Animation */}
        {showImpact && (
          <div className="space-y-6 animate-fadeIn">
            {/* Reputation Change */}
            <div className={`border-2 rounded-lg p-6 ${
              reputationChange > 0 ? 'bg-green-500 bg-opacity-10 border-green-500' :
              reputationChange < 0 ? 'bg-red-500 bg-opacity-10 border-red-500' :
              'bg-gray-500 bg-opacity-10 border-gray-500'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white font-mono mb-2">
                    REPUTATION IMPACT
                  </h3>
                  <p className={`text-3xl font-bold font-mono ${
                    reputationChange > 0 ? 'text-green-400' :
                    reputationChange < 0 ? 'text-red-400' :
                    'text-gray-400'
                  }`}>
                    {reputationChange > 0 ? '+' : ''}{reputationChange}
                  </p>
                </div>
                <div className="text-6xl">
                  {reputationChange > 0 ? '📈' : reputationChange < 0 ? '📉' : '➡️'}
                </div>
              </div>
            </div>

            {/* Consequences */}
            <div className="bg-gradient-to-r from-cyber-purple to-cyber-pink p-6 rounded-lg border border-cyber-purple">
              <h3 className="text-2xl font-bold text-white font-mono mb-4">
                IMMEDIATE CONSEQUENCES:
              </h3>
              <p className="text-white font-mono text-lg leading-relaxed">
                {decision.consequences.faction}
              </p>
            </div>

            {/* Future Impact */}
            <div className="bg-black bg-opacity-60 border border-yellow-500 rounded-lg p-6">
              <h3 className="text-xl font-bold text-yellow-400 font-mono mb-3">
                FUTURE IMPACT:
              </h3>
              <p className="text-gray-300 font-mono">
                {decision.consequences.futureImpact}
              </p>
            </div>

            {/* Current Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black bg-opacity-60 border border-cyber-blue rounded-lg p-4 text-center">
                <div className="text-gray-400 font-mono text-sm mb-2">CASES COMPLETED</div>
                <div className="text-3xl font-bold text-cyber-blue font-mono">
                  {gameState.completedCases.length}/3
                </div>
              </div>
              <div className="bg-black bg-opacity-60 border border-cyber-purple rounded-lg p-4 text-center">
                <div className="text-gray-400 font-mono text-sm mb-2">TOTAL REPUTATION</div>
                <div className={`text-3xl font-bold font-mono ${
                  gameState.reputation >= 10 ? 'text-green-400' :
                  gameState.reputation <= -10 ? 'text-red-400' :
                  'text-yellow-400'
                }`}>
                  {gameState.reputation > 0 ? '+' : ''}{gameState.reputation}
                </div>
              </div>
            </div>

            {/* Continue Button */}
            <div className="text-center pt-6">
              <button
                onClick={onContinue}
                className="px-12 py-4 bg-cyber-blue text-black font-bold font-mono text-xl rounded-lg hover:bg-white transition-all duration-300 hover:scale-105"
                style={{
                  boxShadow: '0 0 30px #00d4ff'
                }}
              >
                {isLastCase ? 'VIEW FINAL OUTCOME →' : 'NEXT CASE →'}
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}

export default CaseResults;
