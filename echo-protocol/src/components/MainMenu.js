import React, { useState, useEffect } from 'react';

function MainMenu({ onStart }) {
  const [glitchText, setGlitchText] = useState('ECHO PROTOCOL');

  useEffect(() => {
    const interval = setInterval(() => {
      const glitchChars = '!@#$%^&*()_+{}|:<>?';
      const original = 'ECHO PROTOCOL';
      let glitched = '';
      
      for (let i = 0; i < original.length; i++) {
        if (Math.random() > 0.9) {
          glitched += glitchChars[Math.floor(Math.random() * glitchChars.length)];
        } else {
          glitched += original[i];
        }
      }
      
      setGlitchText(glitched);
      
      setTimeout(() => setGlitchText(original), 100);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyber-darker via-cyber-dark to-black relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#00d4ff 1px, transparent 1px), linear-gradient(90deg, #00d4ff 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite'
        }}></div>
      </div>

      <div className="relative z-10 text-center px-8 max-w-4xl">
        {/* Title */}
        <h1 className="text-7xl font-bold mb-4 font-mono tracking-wider text-cyber-blue"
            style={{
              textShadow: '0 0 20px #00d4ff, 0 0 40px #00d4ff, 0 0 60px #00d4ff',
              animation: 'pulse 2s ease-in-out infinite'
            }}>
          {glitchText}
        </h1>

        <div className="h-1 w-64 mx-auto mb-8 bg-gradient-to-r from-transparent via-cyber-blue to-transparent"></div>

        {/* Tagline */}
        <p className="text-2xl mb-12 text-gray-300 font-mono">
          The truth is what you make it
        </p>

        {/* Description */}
        <div className="bg-black bg-opacity-50 border border-cyber-blue p-8 mb-12 rounded-lg backdrop-blur-sm">
          <p className="text-lg text-gray-300 mb-4 leading-relaxed">
            You are an <span className="text-cyber-blue font-bold">Echo Agent</span>, 
            investigating crimes in a futuristic city where death is never private.
          </p>
          <p className="text-lg text-gray-300 mb-4 leading-relaxed">
            Use your neural scanner to replay the <span className="text-cyber-purple font-bold">last 10 minutes</span> of 
            anyone's life. But memories conflict, and data can be forged.
          </p>
          <p className="text-lg text-cyber-pink font-bold">
            Which version of the truth will you choose?
          </p>
        </div>

        {/* Start Button */}
        <button
          onClick={onStart}
          className="group relative px-12 py-4 text-2xl font-bold font-mono bg-cyber-blue text-black rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          style={{
            boxShadow: '0 0 30px #00d4ff'
          }}
        >
          <span className="relative z-10">INITIALIZE PROTOCOL</span>
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>

        {/* Warning */}
        <p className="mt-8 text-sm text-gray-500 font-mono">
          WARNING: Your decisions will shape the future. Choose wisely.
        </p>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}

export default MainMenu;
