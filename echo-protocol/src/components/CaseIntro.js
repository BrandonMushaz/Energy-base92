import React, { useState, useEffect } from 'react';

function CaseIntro({ case: caseData, onContinue }) {
  const [scanProgress, setScanProgress] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowDetails(true), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-12 px-8 bg-gradient-to-br from-cyber-darker via-cyber-dark to-black">
      <div className="container mx-auto max-w-5xl">
        {/* Case Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-6 py-2 bg-cyber-blue bg-opacity-20 border border-cyber-blue rounded-full mb-4">
            <span className="text-cyber-blue font-mono font-bold">NEW CASE DETECTED</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 font-mono">
            {caseData.title}
          </h1>
          <p className="text-xl text-gray-400 font-mono">{caseData.location}</p>
        </div>

        {/* Scanning Animation */}
        <div className="bg-black bg-opacity-60 border border-cyber-blue rounded-lg p-8 mb-8">
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-cyber-blue font-mono text-sm">SCANNING CRIME SCENE...</span>
              <span className="text-cyber-blue font-mono text-sm">{scanProgress}%</span>
            </div>
            <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-300"
                style={{ width: `${scanProgress}%` }}
              ></div>
            </div>
          </div>

          {scanProgress === 100 && (
            <div className="text-green-400 font-mono text-sm animate-pulse">
              ✓ SCAN COMPLETE - ECHO DATA AVAILABLE
            </div>
          )}
        </div>

        {/* Case Details */}
        {showDetails && (
          <div className="space-y-6 animate-fadeIn">
            {/* Victim Info */}
            <div className="bg-black bg-opacity-60 border border-cyber-purple rounded-lg p-6">
              <h2 className="text-2xl font-bold text-cyber-purple mb-4 font-mono">VICTIM PROFILE</h2>
              <div className="grid grid-cols-2 gap-4 text-gray-300">
                <div>
                  <span className="text-gray-500 font-mono text-sm">NAME:</span>
                  <p className="text-white font-mono text-lg">{caseData.victim.name}</p>
                </div>
                <div>
                  <span className="text-gray-500 font-mono text-sm">AGE:</span>
                  <p className="text-white font-mono text-lg">{caseData.victim.age}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500 font-mono text-sm">OCCUPATION:</span>
                  <p className="text-white font-mono text-lg">{caseData.victim.occupation}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500 font-mono text-sm">DESCRIPTION:</span>
                  <p className="text-gray-300 font-mono">{caseData.victim.description}</p>
                </div>
              </div>
            </div>

            {/* Scene Description */}
            <div className="bg-black bg-opacity-60 border border-cyber-pink rounded-lg p-6">
              <h2 className="text-2xl font-bold text-cyber-pink mb-4 font-mono">SCENE ANALYSIS</h2>
              <p className="text-gray-300 font-mono mb-4">{caseData.scene.description}</p>
              
              <div className="mt-4">
                <span className="text-gray-500 font-mono text-sm">EVIDENCE COLLECTED:</span>
                <ul className="mt-2 space-y-2">
                  {caseData.scene.evidence.map((item, index) => (
                    <li key={index} className="text-cyber-blue font-mono flex items-center">
                      <span className="mr-2">▸</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Echo Count */}
            <div className="bg-gradient-to-r from-cyber-blue to-cyber-purple p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white font-mono mb-2">
                    {caseData.echoes.length} ECHOES DETECTED
                  </h3>
                  <p className="text-gray-200 font-mono">
                    Review all perspectives before submitting your report
                  </p>
                </div>
                <button
                  onClick={onContinue}
                  className="px-8 py-3 bg-white text-black font-bold font-mono rounded-lg hover:bg-gray-200 transition-all duration-300 hover:scale-105"
                >
                  BEGIN INVESTIGATION →
                </button>
              </div>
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

export default CaseIntro;
