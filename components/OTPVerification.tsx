
import React, { useState, useEffect, useCallback } from 'react';

interface OTPVerificationProps {
  amount: string;
  retryCount: number;
  onUpdateRetryCount: (count: number) => void;
  onCancel: () => void;
}

const OTPVerification: React.FC<OTPVerificationProps> = ({ amount, retryCount, onUpdateRetryCount, onCancel }) => {
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState('Detecting Aadhaar OTP...');

  const MAX_TRIES = 4;

  useEffect(() => {
    // If the global count is already at or above limit, show error immediately
    if (retryCount >= MAX_TRIES) {
      setError('Unable to process too frequent request. Please try again after 24 hours.');
    }
  }, [retryCount]);

  useEffect(() => {
    let interval: any;
    if (timer > 0 && !error) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer, error]);

  const handleResend = useCallback(() => {
    const nextCount = retryCount + 1;
    onUpdateRetryCount(nextCount);
    
    if (nextCount >= MAX_TRIES) {
      setError('Unable to process too frequent request. Please try again after 24 hours.');
      return;
    }
    
    setTimer(60);
    setStatus('Requesting new Aadhaar OTP...');
    setTimeout(() => setStatus('Auto detecting Aadhaar OTP...'), 2000);
  }, [retryCount, onUpdateRetryCount]);

  return (
    <div className="flex flex-col h-screen bg-white">
      <div className="p-4">
        <button onClick={onCancel} className="p-2 text-slate-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center px-8 pt-12">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-8 relative">
          <div className="absolute inset-0 border-2 border-emerald-500 border-dashed rounded-full animate-spin duration-[4s]"></div>
          <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-2">Aadhaar OTP</h2>
        <p className="text-slate-500 text-center text-sm mb-12">
          Confirming sell order of <span className="font-bold text-slate-800">₹{amount}</span>. 
          Please do not close this window.
        </p>

        {error ? (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl text-center animate-in fade-in zoom-in-95 duration-300">
            <svg className="w-10 h-10 text-rose-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p className="text-rose-600 font-semibold">{error}</p>
            <button 
              onClick={onCancel}
              className="mt-4 text-slate-600 text-sm font-bold underline active:text-slate-800"
            >
              Go Back to Dashboard
            </button>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center">
            <div className="flex space-x-4 mb-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-10 h-12 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center">
                   <div className="w-2 h-2 bg-slate-300 rounded-full animate-pulse" style={{ animationDelay: `${i * 150}ms` }}></div>
                </div>
              ))}
            </div>

            <p className="text-emerald-600 font-medium text-sm mb-12 animate-pulse">
              {status}
            </p>

            <div className="text-center">
              {timer > 0 ? (
                <p className="text-slate-400 text-sm">Resend OTP in <span className="text-slate-900 font-bold">{timer}s</span></p>
              ) : (
                <button
                  onClick={handleResend}
                  className="text-emerald-600 font-bold hover:underline active:scale-95 transition-transform"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto mb-8 text-center px-4">
          <p className="text-slate-400 text-[10px] leading-relaxed">
            Note: For your security, keyboard input is disabled on this page. Our system will automatically read the SMS OTP received on your Aadhaar-linked mobile number.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
