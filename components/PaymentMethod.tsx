import React from 'react';

interface PaymentMethodProps {
  amount: string;
  onBack: () => void;
  onClose: () => void;
}

const PaymentMethod: React.FC<PaymentMethodProps> = ({ amount, onBack, onClose }) => {
  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Navbar */}
      <div className="p-4 flex items-center justify-between sticky top-0 bg-white z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-slate-900 pr-8">Deposit INR</h1>
      </div>

      <div className="flex-1 px-6 pt-8 overflow-y-auto no-scrollbar">
        <div className="flex flex-col items-center mb-10">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Depositing</span>
          <span className="text-4xl font-black text-slate-900">₹{parseInt(amount).toLocaleString('en-IN')}</span>
        </div>

        <h2 className="text-center font-bold text-slate-900 mb-6">Select Payment Method</h2>

        {/* UPI Card */}
        <div className="border border-emerald-100 rounded-3xl p-5 mb-5 relative hover:bg-emerald-50/20 active:scale-[0.99] transition-all cursor-pointer shadow-sm shadow-emerald-50/50">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <h3 className="text-lg font-bold text-slate-900">UPI</h3>
              <span className="bg-emerald-100 text-emerald-600 text-[10px] px-2 py-0.5 rounded-full font-bold">Recommended</span>
            </div>
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </div>

          <div className="flex space-x-6 mb-5">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold">ETA: 5 mins</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold">Fees: ₹0</span>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex items-start space-x-2">
              <div className="bg-emerald-500 rounded-full p-0.5 mt-0.5">
                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-tight">Add funds from UPI ID linked to your CoinSwitch registered bank account.</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="bg-rose-500 rounded-full p-0.5 mt-0.5">
                <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-tight">Do not use Credit Cards for deposits.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <img src="https://img.icons8.com/color/48/google-pay-india.png" className="w-7 h-7" alt="gpay" />
            <img src="https://img.icons8.com/color/48/phone-pe.png" className="w-7 h-7" alt="phonepe" />
            <img src="https://img.icons8.com/color/48/paytm.png" className="w-7 h-7" alt="paytm" />
            <img src="https://img.icons8.com/color/48/bhim.png" className="w-7 h-7" alt="bhim" />
            <div className="w-7 h-7 bg-blue-900 rounded-md flex items-center justify-center">
              <span className="text-white text-[8px] font-black">HDFC</span>
            </div>
          </div>
        </div>

        {/* Bank Transfer Card */}
        <div className="border border-slate-100 rounded-3xl p-5 mb-10 hover:bg-slate-50/50 active:scale-[0.99] transition-all cursor-pointer shadow-sm shadow-slate-50">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Bank Transfer</h3>
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </div>

          <div className="flex space-x-6 mb-5">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold">Time: Instant</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold">Fees: ₹0</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <div className="bg-emerald-500 rounded-full p-0.5 mt-0.5">
                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-tight">Add CoinSwitch as a beneficiary in your registered bank account to transfer funds.</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="bg-rose-500 rounded-full p-0.5 mt-0.5">
                <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-tight">Do not deposit using UPI apps.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;