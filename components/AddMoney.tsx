import React, { useState } from 'react';

interface AddMoneyProps {
  onBack: () => void;
  onConfirm: (amount: string) => void;
}

const AddMoney: React.FC<AddMoneyProps> = ({ onBack, onConfirm }) => {
  const [amount, setAmount] = useState('500');

  const quickAmounts = ['500', '1000', '5000', '10000'];

  const handleQuickAdd = (val: string) => {
    const current = parseInt(amount) || 0;
    const add = parseInt(val);
    setAmount((current + add).toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setAmount(val);
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Navbar */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-white z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-slate-900 pr-8">Add Money</h1>
      </div>

      <div className="flex-1 px-6 pt-4 pb-24 overflow-y-auto no-scrollbar">
        {/* Balance Card */}
        <div className="bg-slate-50/50 rounded-2xl p-6 flex flex-col items-center mb-10 border border-slate-100 shadow-sm">
          <span className="text-3xl font-bold text-slate-900 mb-2">₹0.09</span>
          <span className="text-slate-400 text-sm font-medium">Current Balance</span>
        </div>

        {/* Amount Input */}
        <div className="mb-8">
          <label className="block text-slate-400 text-sm font-semibold mb-3">Enter Amount in INR</label>
          <div className="bg-[#f3f6ff] rounded-2xl p-5 relative">
            <div className="flex items-center text-center justify-center">
              <span className="text-3xl font-bold text-slate-900 mr-1">₹</span>
              <input 
                type="text"
                inputMode="numeric"
                value={amount}
                onChange={handleInputChange}
                className="bg-transparent text-3xl font-bold text-slate-900 focus:outline-none w-32"
              />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-center text-[11px] font-bold text-slate-300">
            <span>Min: ₹100 | Max: ₹5,00,000</span>
          </div>
        </div>

        {/* Quick Amount Chips */}
        <div className="grid grid-cols-4 gap-3 mb-10">
          {quickAmounts.map(val => (
            <button 
              key={val}
              onClick={() => handleQuickAdd(val)}
              className="py-2.5 bg-indigo-50/50 text-indigo-600 rounded-xl text-xs font-bold border border-indigo-100/50 active:scale-95 transition-all"
            >
              +{val.toLocaleString()}
            </button>
          ))}
        </div>

        {/* Limits/Info */}
        <div className="space-y-4 px-1">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-500 rounded-full p-0.5">
              <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-700 text-[13px] font-medium">UPI Transfer limit</span>
              <span className="text-slate-400 text-[13px]">Min ₹100 Max ₹1,00,000</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-500 rounded-full p-0.5">
              <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-700 text-[13px] font-medium">Bank Transfer limit</span>
              <span className="text-slate-400 text-[13px]">Min ₹100 Max ₹5,00,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-6 left-0 right-0 px-6 max-w-md mx-auto">
        <button 
          onClick={() => onConfirm(amount)}
          disabled={!amount || parseInt(amount) < 100}
          className="w-full bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 text-slate-900 py-4 rounded-2xl font-bold text-lg flex items-center justify-center space-x-2 shadow-xl shadow-emerald-100 active:scale-[0.98] transition-all"
        >
          <span>Deposit ₹{parseInt(amount).toLocaleString('en-IN') || 0}</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
      </div>
    </div>
  );
};

export default AddMoney;