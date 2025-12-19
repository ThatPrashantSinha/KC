import React, { useState } from 'react';

interface SellSelectionProps {
  maxAmount: number;
  btcPrice: number;
  onBack: () => void;
  onConfirm: (amount: string) => void;
}

const SellSelection: React.FC<SellSelectionProps> = ({ maxAmount, btcPrice, onBack, onConfirm }) => {
  const [amount, setAmount] = useState<string>('');

  const handlePercentClick = (percent: number) => {
    const calculated = (maxAmount * (percent / 100)).toFixed(0);
    setAmount(calculated);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d+$/.test(value)) {
      setAmount(value);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <div className="p-4 flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-slate-900 pr-8">Sell Bitcoin</h1>
      </div>

      <div className="flex-1 p-6 flex flex-col">
        <div className="text-center mb-12">
          <p className="text-slate-500 text-sm mb-2 font-medium uppercase tracking-wider">Portfolio Balance: ₹{maxAmount.toLocaleString('en-IN')}</p>
          <div className="relative inline-block w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl font-black text-slate-900">₹</span>
            <input
              type="text"
              inputMode="numeric"
              value={amount}
              onChange={handleInputChange}
              placeholder="0"
              className="text-center text-5xl font-black text-slate-900 w-full bg-transparent focus:outline-none placeholder-slate-200 pl-8"
              autoFocus
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-12">
          {[25, 50, 75, 100].map((p) => (
            <button
              key={p}
              onClick={() => handlePercentClick(p)}
              className="py-3 bg-slate-50 border border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-600 text-slate-600 rounded-2xl text-sm font-black transition-all active:scale-95"
            >
              {p === 100 ? 'MAX' : `${p}%`}
            </button>
          ))}
        </div>

        <div className="bg-slate-50 border border-slate-100 p-5 rounded-[28px] mb-auto">
          <div className="flex justify-between text-sm mb-3">
            <span className="text-slate-500 font-medium">Current BTC Price</span>
            <span className="text-slate-900 font-black">₹{btcPrice.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-medium">Service Fee</span>
            <span className="text-emerald-500 font-black">₹0.00</span>
          </div>
        </div>

        <button
          onClick={() => amount && onConfirm(amount)}
          disabled={!amount || Number(amount) <= 0 || Number(amount) > maxAmount}
          className={`w-full py-5 rounded-[28px] font-black text-xl shadow-2xl transition-all active:scale-95 ${
            amount && Number(amount) > 0 && Number(amount) <= maxAmount
              ? 'bg-emerald-500 text-white shadow-emerald-200/50'
              : 'bg-slate-100 text-slate-300 cursor-not-allowed'
          }`}
        >
          {Number(amount) > maxAmount ? 'Insufficient Balance' : 'Confirm Sell'}
        </button>
      </div>
    </div>
  );
};

export default SellSelection;