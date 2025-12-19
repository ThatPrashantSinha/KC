
import React from 'react';

interface BankConfirmationProps {
  onBack: () => void;
  onConfirm: () => void;
}

const BankConfirmation: React.FC<BankConfirmationProps> = ({ onBack, onConfirm }) => {
  // Provided details: Account Number 2040127000243, IFSC CNRB0002040
  const maskedAcc = "*********0243";
  // Show first 4 (CNRB) and last 4 (2040)
  const maskedIfsc = "CNRB***2040";

  return (
    <div className="flex flex-col h-screen bg-white">
      <div className="p-4 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-slate-900 pr-8">Bank Details</h1>
      </div>

      <div className="flex-1 p-6">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Confirm Destination</h2>
          <p className="text-slate-500 text-sm">Please verify the bank account where the funds will be deposited.</p>
        </div>

        <div className="space-y-6 mb-12">
          <div>
            <label className="block text-slate-400 font-semibold mb-2">Account Number</label>
            <div className="bg-[#f3f6ff] p-5 rounded-2xl">
              <span className="text-2xl font-bold tracking-wider text-slate-500">{maskedAcc}</span>
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-2">IFSC Code</label>
            <div className="bg-[#f3f6ff] p-5 rounded-2xl">
              <span className="text-2xl font-bold tracking-wider text-slate-500">{maskedIfsc}</span>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl mb-auto">
          <div className="flex space-x-3">
            <svg className="w-5 h-5 text-amber-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs text-amber-800 leading-relaxed font-medium">
              Funds will be credited to this verified primary bank account within 1-2 business days.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <button
          onClick={onConfirm}
          className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-100 transition-all active:scale-95"
        >
          Confirm & Proceed
        </button>
      </div>
    </div>
  );
};

export default BankConfirmation;
