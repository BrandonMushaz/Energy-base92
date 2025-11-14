import React, { useState } from 'react';

function DecisionScreen({ case: caseData, viewedEchoes, onViewEcho, onMakeDecision }) {
  const [selectedEcho, setSelectedEcho] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const hasViewedEcho = (echoId) => {
    return viewedEchoes.some(e => e.id === echoId);
  };

  const allEchoesViewed = caseData.echoes.every(echo => hasViewedEcho(echo.id));

  const handleSelectDecision = (echo) => {
    setSelectedEcho(echo);
    setShowConfirmation(true);
  };

  const confirmDecision = () => {
    onMakeDecision(selectedEcho);
  };

  const cancelDecision = () => {
    setSelectedEcho(null);
    setShowConfirmation(false);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-8 bg-gradient-to-br from-cyber-darker via-cyber-dark to-black">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4 font-mono">
            INVESTIGATION TERMINAL
          </h1>
          <p className="text-xl text-gray-400 font-mono">
            Review all echoes and submit your official report
          </p>
          {!allEchoesViewed && (
            <div className="mt-4 inline-block px-4 py-2 bg-yellow-500 bg-opacity-20 border border-yellow-500 rounded-lg">
              <span className="text-yellow-400 font-mono text-sm">
                ⚠ WARNING: Not all echoes have been reviewed
              </span>
            </div>
          )}
        </div>

        {/* Echo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {caseData.echoes.map((echo, index) => {
            const viewed = hasViewedEcho(echo.id);
            return (
              <div
                key={echo.id}
                className={`relative bg-black bg-opacity-60 border-2 rounded-lg p-6 transition-all duration-300 hover:scale-105 ${
                  viewed ? 'border-cyber-blue' : 'border-gray-700'
                }`}
              >
                {/* Echo Number */}
                <div className="absolute top-4 right-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono ${
                    viewed ? 'bg-cyber-blue text-black' : 'bg-gray-700 text-gray-400'
                  }`}>
                    {index + 1}
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mb-4">
                  {viewed ? (
                    <span className="inline-block px-3 py-1 bg-green-500 bg-opacity-20 border border-green-500 rounded-full text-green-400 font-mono text-xs">
                      ✓ REVIEWED
                    </span>
                  ) : (
                    <span className="inline-block px-3 py-1 bg-gray-700 bg-opacity-50 border border-gray-600 rounded-full text-gray-400 font-mono text-xs">
                      NOT REVIEWED
                    </span>
                  )}
                </div>

                {/* Echo Info */}
                <h3 className="text-xl font-bold text-white mb-2 font-mono pr-12">
                  {echo.title}
                </h3>
                <p className="text-gray-400 font-mono text-sm mb-4">
                  SOURCE: {echo.source}
                </p>

                {viewed && (
                  <div className="mb-4 p-3 bg-cyber-blue bg-opacity-10 border border-cyber-blue rounded">
                    <p className="text-cyber-blue font-mono text-sm">
                      {echo.conclusion.substring(0, 100)}...
                    </p>
                  </div>
                )}

                {/* Buttons */}
                <div className="space-y-2">
                  <button
                    onClick={() => onViewEcho(echo)}
                    className={`w-full py-2 font-mono font-bold rounded transition-all duration-300 ${
                      viewed 
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                        : 'bg-cyber-purple text-white hover:bg-cyber-pink'
                    }`}
                  >
                    {viewed ? 'REVIEW AGAIN' : 'VIEW ECHO'}
                  </button>

                  {viewed && (
                    <button
                      onClick={() => handleSelectDecision(echo)}
                      className="w-full py-2 bg-cyber-blue text-black font-mono font-bold rounded hover:bg-white transition-all duration-300"
                    >
                      SUBMIT THIS VERSION
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Indicator */}
        <div className="bg-black bg-opacity-60 border border-cyber-blue rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 font-mono">INVESTIGATION PROGRESS</span>
            <span className="text-cyber-blue font-mono font-bold">
              {viewedEchoes.length}/{caseData.echoes.length} ECHOES REVIEWED
            </span>
          </div>
          <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-500"
              style={{ width: `${(viewedEchoes.length / caseData.echoes.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 px-8">
          <div className="bg-cyber-dark border-2 border-cyber-pink rounded-lg p-8 max-w-2xl w-full animate-fadeIn">
            <h2 className="text-3xl font-bold text-cyber-pink mb-6 font-mono">
              CONFIRM OFFICIAL REPORT
            </h2>
            
            <div className="bg-black bg-opacity-60 border border-cyber-blue rounded-lg p-6 mb-6">
              <p className="text-white font-mono text-lg mb-4">
                You are about to submit the following conclusion as the official record:
              </p>
              <p className="text-cyber-blue font-mono font-bold text-xl mb-4">
                {selectedEcho.conclusion}
              </p>
              <div className="border-t border-gray-700 pt-4 mt-4">
                <p className="text-yellow-400 font-mono text-sm mb-2">
                  ⚠ WARNING: This decision cannot be undone
                </p>
                <p className="text-gray-400 font-mono text-sm">
                  Your choice will affect future cases and determine your ending.
                </p>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={cancelDecision}
                className="flex-1 py-3 bg-gray-700 text-white font-mono font-bold rounded hover:bg-gray-600 transition-all duration-300"
              >
                CANCEL
              </button>
              <button
                onClick={confirmDecision}
                className="flex-1 py-3 bg-cyber-pink text-white font-mono font-bold rounded hover:bg-cyber-purple transition-all duration-300"
                style={{
                  boxShadow: '0 0 30px #ff006e'
                }}
              >
                CONFIRM & SUBMIT
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default DecisionScreen;
