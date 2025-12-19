import React from 'react';

interface PortfolioProps {
  currentValue: number;
  onHomeClick: () => void;
  onMarketClick: () => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ currentValue, onHomeClick, onMarketClick }) => {
  const investedValue = 155000;
  const profitINR = currentValue - investedValue;
  const profitPercent = ((profitINR / investedValue) * 100).toFixed(2);

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 flex items-center justify-between">
        <h1 className="text-2xl font-black text-slate-900">Portfolio</h1>
        <button className="flex items-center space-x-1 bg-slate-50 px-4 py-2 rounded-full border border-slate-100 active:scale-95 transition-transform">
          <span className="text-[13px] font-bold text-slate-900">View Orders</span>
          <svg className="w-3.5 h-3.5 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-24">
        {/* Summary Grid */}
        <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
          <div>
            <p className="text-[13px] text-slate-400 font-medium mb-1">Invested Value</p>
            <p className="text-xl font-bold text-slate-900">₹{investedValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] text-slate-400 font-medium mb-1">Current Value</p>
            <p className="text-xl font-bold text-slate-900">₹{currentValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
          </div>
          <div>
            <p className="text-[13px] text-slate-400 font-medium mb-1">Profit INR</p>
            <p className="text-xl font-bold text-emerald-500">₹{profitINR.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] text-slate-400 font-medium mb-1">Profit%</p>
            <p className="text-xl font-bold text-emerald-500">{profitPercent}%</p>
          </div>
        </div>

        {/* Cryptos Section */}
        <div className="mb-4">
          <h2 className="text-xl font-black text-slate-900 mb-6 tracking-tight">Cryptos</h2>
          
          <div className="border border-slate-100 rounded-[32px] p-5 mb-4 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center p-2.5">
                  <img src="https://cryptologos.cc/logos/bitcoin-btc-logo.png" alt="Bitcoin" className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">Bitcoin</span>
                  <span className="text-[13px] text-slate-400 font-medium">0.02079051</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-bold text-emerald-500">{profitPercent}%</span>
                <span className="text-[11px] text-slate-400 font-medium">Profit%</span>
              </div>
            </div>
            <div className="grid grid-cols-3 pt-4 border-t border-slate-50 text-[11px]">
              <div className="flex flex-col">
                <span className="text-slate-400 font-medium mb-1 uppercase tracking-wider">Invested</span>
                <span className="font-bold text-slate-900">₹1.55L</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-slate-400 font-medium mb-1 uppercase tracking-wider">Current</span>
                <span className="font-bold text-slate-900">₹{(currentValue/100000).toFixed(2)}L</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-slate-400 font-medium mb-1 uppercase tracking-wider">Total Profit</span>
                <span className="font-bold text-emerald-500">₹{(profitINR/1000).toFixed(1)}K</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info (Available / Locked) */}
        <div className="mt-8 bg-[#f8fbff] rounded-[24px] p-5 border border-blue-50">
          <div className="flex items-center justify-between text-[13px]">
             <div className="flex flex-col">
               <div className="flex items-center space-x-1 mb-1">
                 <div className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">₹</div>
                 <span className="text-slate-400 font-medium">Available</span>
               </div>
               <span className="text-slate-900 font-bold">₹0.09</span>
             </div>
             <div className="flex flex-col items-end">
               <div className="flex items-center space-x-1 mb-1">
                 <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                 <span className="text-slate-400 font-medium">Locked</span>
               </div>
               <span className="text-slate-900 font-bold">₹0</span>
             </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-100 px-4 py-2 flex items-center justify-between z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <div onClick={onHomeClick} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
          <span className="text-[10px] font-medium mt-1">Home</span>
        </div>
        <div onClick={onMarketClick} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4" /></svg>
          <span className="text-[10px] font-medium mt-1">Market</span>
        </div>
        <div className="flex flex-col items-center text-emerald-600">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          <span className="text-[10px] font-bold mt-1">Portfolio</span>
        </div>
        <div className="flex flex-col items-center text-slate-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <span className="text-[10px] font-medium mt-1">Futures</span>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;