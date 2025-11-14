import React, { useState, useEffect } from 'react';

function EchoViewer({ echo, onComplete }) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [scanLines, setScanLines] = useState(0);

  const fullText = echo.narrative.trim();

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(fullText.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 20);
      return () => clearTimeout(timeout);
    } else {
      setIsComplete(true);
    }
  }, [currentIndex, fullText]);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLines(prev => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const skipToEnd = () => {
    setDisplayedText(fullText);
    setCurrentIndex(fullText.length);
    setIsComplete(true);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-8 bg-gradient-to-br from-cyber-darker via-black to-cyber-dark relative overflow-hidden">
      {/* Scan line effect */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          background: `linear-gradient(transparent ${scanLines}%, #00d4ff ${scanLines}%, transparent ${scanLines + 1}%)`,
          transition: 'background 0.05s linear'
        }}
      ></div>

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Echo Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="inline-block px-4 py-1 bg-red-500 bg-opacity-20 border border-red-500 rounded-full mb-2">
                <span className="text-red-400 font-mono font-bold text-sm animate-pulse">
                  ● ECHO PLAYBACK ACTIVE
                </span>
              </div>
              <h1 className="text-4xl font-bold text-white font-mono">{echo.title}</h1>
            </div>
            {!isComplete && (
              <button
                onClick={skipToEnd}
                className="px-4 py-2 bg-gray-700 text-gray-300 font-mono text-sm rounded hover:bg-gray-600 transition-colors"
              >
                SKIP →
              </button>
            )}
          </div>
          
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-gray-500 font-mono">SOURCE:</span>
            <span className="text-cyber-blue font-mono font-bold">{echo.source}</span>
            <span className="text-gray-500 font-mono">|</span>
            <span className="text-gray-500 font-mono">PERSPECTIVE:</span>
            <span className="text-cyber-purple font-mono font-bold">{echo.perspective}</span>
          </div>
        </div>

        {/* Echo Content */}
        <div className="bg-black bg-opacity-80 border-2 border-cyber-blue rounded-lg p-8 mb-8 min-h-[500px] relative">
          {/* Glitch effect overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-5"
               style={{
                 backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #00d4ff 2px, #00d4ff 4px)',
               }}>
          </div>

          <div className="relative z-10">
            <pre className="text-gray-300 font-mono text-lg leading-relaxed whitespace-pre-wrap">
              {displayedText}
              {!isComplete && <span className="animate-pulse text-cyber-blue">▊</span>}
            </pre>
          </div>
        </div>

        {/* Conclusion */}
        {isComplete && (
          <div className="animate-fadeIn space-y-6">
            <div className="bg-gradient-to-r from-cyber-purple to-cyber-pink p-6 rounded-lg border border-cyber-purple">
              <h3 className="text-xl font-bold text-white font-mono mb-3">CONCLUSION:</h3>
              <p className="text-white font-mono text-lg">{echo.conclusion}</p>
            </div>

            {/* Consequences Preview */}
            <div className="bg-black bg-opacity-60 border border-yellow-500 rounded-lg p-6">
              <h3 className="text-xl font-bold text-yellow-400 font-mono mb-3">
                POTENTIAL CONSEQUENCES:
              </h3>
              <p className="text-gray-300 font-mono">{echo.consequences.faction}</p>
              <div className="mt-4 flex items-center space-x-4">
                <span className="text-gray-500 font-mono text-sm">REPUTATION IMPACT:</span>
                <span className={`font-mono font-bold ${
                  echo.consequences.reputation > 0 ? 'text-green-400' : 
                  echo.consequences.reputation < 0 ? 'text-red-400' : 'text-gray-400'
                }`}>
                  {echo.consequences.reputation > 0 ? '+' : ''}{echo.consequences.reputation}
                </span>
              </div>
            </div>

            {/* Continue Button */}
            <div className="text-center">
              <button
                onClick={onComplete}
                className="px-12 py-4 bg-cyber-blue text-black font-bold font-mono text-xl rounded-lg hover:bg-cyber-purple hover:text-white transition-all duration-300 hover:scale-105"
                style={{
                  boxShadow: '0 0 30px #00d4ff'
                }}
              >
                RETURN TO INVESTIGATION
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

export default EchoViewer;
