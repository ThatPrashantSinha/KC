
import React, { useState, useEffect } from 'react';

interface PINScreenProps {
  onSuccess: () => void;
}

const PINScreen: React.FC<PINScreenProps> = ({ onSuccess }) => {
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<boolean>(false);
  const [isShaking, setIsShaking] = useState<boolean>(false);

  const CORRECT_PIN = '1340';

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === CORRECT_PIN) {
        setError(false);
        setTimeout(() => onSuccess(), 300);
      } else {
        // Trigger shake and error
        setError(true);
        setIsShaking(true);
        setTimeout(() => {
          setPin('');
          setIsShaking(false);
        }, 500);
      }
    } else {
      if (error) setError(false);
    }
  }, [pin, onSuccess, error]);

  const handleKeyClick = (key: string) => {
    if (pin.length < 4 && !isShaking) {
      setPin(prev => prev + key);
    }
  };

  const handleBackspace = () => {
    if (!isShaking) {
      setPin(prev => prev.slice(0, -1));
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <div className="p-4 flex justify-end">
        <button className="text-emerald-600 font-semibold">Help</button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* App Logo Placeholder */}
        <div className="mb-8">
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
             <path d="M50 0C22.4 0 0 22.4 0 50C0 77.6 22.4 100 50 100C77.6 100 100 77.6 100 50" fill="#22C55E" />
             <path d="M70 40C70 56.5 56.5 70 40 70C23.5 70 10 56.5 10 40C10 23.5 23.5 10 40 10" fill="#14532D" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-slate-800 mb-2">Enter Your PIN</h1>
        <p className={`text-sm mb-12 transition-colors duration-300 ${error ? 'text-rose-500 font-medium' : 'text-slate-500'}`}>
          {error ? 'Incorrect PIN. Please try again.' : 'Access your account with your 4-digit PIN'}
        </p>

        <div className={`flex space-x-6 mb-16 ${isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}>
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full transition-all duration-200 ${
                pin.length > i 
                  ? (error ? 'bg-rose-500 scale-110' : 'bg-emerald-600 scale-110') 
                  : 'bg-slate-300'
              }`}
            />
          ))}
        </div>

        <button className="text-emerald-600 font-semibold mb-8">Forgot PIN?</button>
      </div>

      {/* Custom Numpad matching reference style */}
      <div className="bg-white border-t border-slate-100 grid grid-cols-3 gap-0 rounded-t-[32px] shadow-[0_-8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handleKeyClick(num.toString())}
            className="h-20 flex items-center justify-center text-2xl font-medium text-slate-700 active:bg-slate-50 border-b border-r border-slate-50 last:border-r-0 transition-colors"
          >
            {num}
          </button>
        ))}
        <div className="h-20 border-r border-slate-50" />
        <button
          onClick={() => handleKeyClick('0')}
          className="h-20 flex items-center justify-center text-2xl font-medium text-slate-700 active:bg-slate-50 border-r border-slate-50 transition-colors"
        >
          0
        </button>
        <button
          onClick={handleBackspace}
          className="h-20 flex items-center justify-center text-slate-400 active:bg-slate-50 transition-colors"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414a2 2 0 001.414.586H19a2 2 0 002-2V7a2 2 0 00-2-2h-8.172a2 2 0 00-1.414.586L3 12z" />
          </svg>
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
      `}} />
    </div>
  );
};

export default PINScreen;
