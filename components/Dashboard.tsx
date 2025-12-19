
import React, { useState } from 'react';

interface DashboardProps {
  portfolioValue: number;
  onSellClick: () => void;
  onWeb3Click: () => void;
  onAddMoneyClick: () => void;
  onMarketClick: () => void;
  onPortfolioClick: () => void;
  onProfileClick: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ portfolioValue, onSellClick, onWeb3Click, onAddMoneyClick, onMarketClick, onPortfolioClick, onProfileClick }) => {
  const [showDevPopup, setShowDevPopup] = useState(false);
  const [showLemonnModal, setShowLemonnModal] = useState(false);

  const investedValue = 155000;
  const profitPercent = (((portfolioValue - investedValue) / investedValue) * 100).toFixed(2);
  const displayValue = `₹${(portfolioValue / 100000).toFixed(2)}L`;

  const triggerDevPopup = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setShowDevPopup(true);
  };

  const lemonIconUrl = "https://img.icons8.com/color/144/lemon.png";

  return (
    <div className="flex flex-col h-screen bg-white overflow-y-auto no-scrollbar pb-24 relative">
      {/* Lemonn Promotion Modal */}
      {showLemonnModal && (
        <div 
          className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setShowLemonnModal(false)}
        >
          <div 
            className="absolute bottom-0 left-0 right-0 max-w-md mx-auto bg-white rounded-t-[40px] p-8 pb-10 shadow-2xl animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center">
              <h2 className="text-2xl font-black text-slate-900 mb-1">Lemonn</h2>
              <p className="text-slate-500 text-[11px] font-bold uppercase tracking-tight mb-6">Stocks • Mutual Funds • F&O</p>
              
              <div className="relative w-48 h-48 mb-6 flex items-center justify-center">
                <div className="absolute inset-0 bg-slate-50 rounded-full scale-90 opacity-40"></div>
                <img src={lemonIconUrl} alt="Lemon character" className="w-32 h-32 object-contain relative z-10 drop-shadow-xl" />
              </div>

              <h3 className="text-3xl font-black text-slate-900 mb-1 tracking-tight">MTF @ 10.95% p.a.</h3>
              <p className="text-slate-400 text-[11px] font-bold tracking-[0.2em] uppercase mb-8">Unbeatable Interest Rate</p>

              <button 
                onClick={() => setShowLemonnModal(false)}
                className="w-full py-5 bg-[#3ee495] hover:bg-[#34c983] text-slate-900 font-black rounded-2xl active:scale-95 transition-all text-xl shadow-xl shadow-emerald-50"
              >
                Invest on Lemonn
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="px-4 py-4 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onProfileClick}
            className="w-10 h-10 rounded-full bg-[#3ee495] flex items-center justify-center border border-emerald-50 active:scale-90 transition-transform overflow-hidden"
          >
            <svg viewBox="0 0 100 100" className="w-8 h-8 text-slate-800">
              <circle cx="50" cy="50" r="48" fill="none" />
              <path d="M30 40 C30 38, 32 38, 32 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M68 40 C68 38, 70 38, 70 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M48 45 L40 65" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M40 75 Q60 85 80 65" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </button>
          <div className="relative flex-1 min-w-[120px]">
            <input type="text" placeholder="Futures" className="bg-slate-50 border border-slate-100 rounded-full py-2 px-10 text-sm focus:outline-none w-full" readOnly />
            <svg className="w-4 h-4 absolute left-4 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 ml-2">
          <button onClick={onAddMoneyClick} className="p-2 bg-slate-50 rounded-lg active:scale-90 transition-transform">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
          </button>
          <button onClick={() => setShowLemonnModal(true)} className="p-2 bg-slate-50 rounded-lg active:scale-90 transition-transform">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12z" /></svg>
          </button>
        </div>
      </div>

      <div className="px-5 pt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-500 font-medium">Spot Portfolio</span>
          <button className="p-2 bg-slate-50 rounded-full">
            <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div className="flex items-baseline space-x-3 mb-6">
          <h2 className="text-3xl font-bold text-slate-900">{displayValue}</h2>
          <div className="flex items-center text-emerald-500 font-semibold">
            <svg className="w-4 h-4 mr-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5H7z"/></svg>
            <span>{profitPercent}%</span>
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex space-x-3 mb-8 overflow-x-auto no-scrollbar">
          <div onClick={onWeb3Click} className="flex-1 min-w-[110px] bg-slate-50 border border-slate-100 p-3 rounded-xl flex justify-between items-center cursor-pointer active:bg-slate-100 transition-colors">
            <span className="font-semibold text-slate-700">Web3</span>
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </div>
          <div onClick={triggerDevPopup} className="flex-1 min-w-[110px] bg-slate-50 border border-slate-100 p-3 rounded-xl flex justify-between items-center cursor-pointer active:bg-slate-100 transition-colors">
            <span className="font-semibold text-slate-700">Futures</span>
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </div>
          <div onClick={triggerDevPopup} className="flex-1 min-w-[110px] bg-slate-50 border border-slate-100 p-3 rounded-xl flex justify-between items-center cursor-pointer active:bg-slate-100 transition-colors">
            <span className="font-semibold text-slate-700">Options</span>
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </div>
        </div>

        <div className="flex space-x-4 mb-10">
          <button onClick={onSellClick} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-95">
            <span className="mr-2 text-xl">₿</span> Sell BTC
          </button>
          <button onClick={onAddMoneyClick} className="flex-1 bg-white border border-emerald-500 text-emerald-600 font-bold py-4 rounded-xl transition-all active:bg-emerald-50 active:scale-95">
            Add Money
          </button>
        </div>

        {/* Explore More Section */}
        <div className="mb-8">
          <div className="flex items-center mb-8 px-2">
            <div className="flex-1 h-[1px] bg-slate-100"></div>
            <span className="px-4 text-slate-900 font-bold text-[15px] tracking-tight">Explore More</span>
            <div className="flex-1 h-[1px] bg-slate-100"></div>
          </div>
          
          <div className="grid grid-cols-4 gap-4 text-center px-1">
            {/* Web3 Coins */}
            <div onClick={onWeb3Click} className="flex flex-col items-center cursor-pointer group">
              <div className="w-[60px] h-[60px] bg-slate-50 border border-slate-100/60 rounded-[20px] flex items-center justify-center mb-3 relative group-active:scale-95 transition-transform shadow-sm">
                <div className="bg-rose-500 text-[10px] text-white px-1.5 py-0.5 rounded-lg font-black absolute -top-1.5 -right-1.5 z-10 shadow-sm border border-white">New</div>
                <svg className="w-8 h-8 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l3 1.5M12 2l-3 1.5M12 2v3M9 3.5l-3 1.5M15 3.5l3 1.5M6 5v3M18 5v3M6 8l3 1.5M18 8l-3 1.5M12 10V7M12 10l3-1.5M12 10l-3-1.5M9 11.5l-3 1.5M15 11.5l3 1.5M6 13v3M18 13v3M6 16l3 1.5M18 16l-3 1.5M12 18v-3M12 18l3-1.5M12 18l-3-1.5M9 19.5l-3 1.5M15 19.5l3 1.5M6 21v1M18 21v1M12 23v1" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <span className="text-[11px] text-slate-500 font-bold leading-tight">Web3<br/>Coins</span>
            </div>

            {/* Crypto Deposit */}
            <div onClick={triggerDevPopup} className="flex flex-col items-center cursor-pointer group">
              <div className="w-[60px] h-[60px] bg-slate-50 border border-slate-100/60 rounded-[20px] flex items-center justify-center mb-3 group-active:scale-95 transition-transform shadow-sm">
                <svg className="w-8 h-8 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v8M9 13l3 3 3-3" />
                  <path d="M12 12c-1.5 0-2.5-1-2.5-2s1-2 2.5-2 2.5 1 2.5 2-1 2-2.5 2z" />
                </svg>
              </div>
              <span className="text-[11px] text-slate-500 font-bold leading-tight">Crypto<br/>Deposit</span>
            </div>

            {/* Stake & Earn */}
            <div onClick={triggerDevPopup} className="flex flex-col items-center cursor-pointer group">
              <div className="w-[60px] h-[60px] bg-slate-50 border border-slate-100/60 rounded-[20px] flex items-center justify-center mb-3 group-active:scale-95 transition-transform shadow-sm">
                <svg className="w-8 h-8 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M9.5 14.5l5-5" />
                  <circle cx="10" cy="10" r="0.5" fill="currentColor" />
                  <circle cx="14" cy="14" r="0.5" fill="currentColor" />
                  <path d="M19 12h2M3 12h2M12 3v2M12 19v2" />
                </svg>
              </div>
              <span className="text-[11px] text-slate-500 font-bold leading-tight">Stake &<br/>Earn</span>
            </div>

            {/* Stock Rewards */}
            <div onClick={() => setShowLemonnModal(true)} className="flex flex-col items-center cursor-pointer group">
              <div className="w-[60px] h-[60px] bg-[#ebfbe5] border border-emerald-100/60 rounded-[20px] flex items-center justify-center mb-3 group-active:scale-95 transition-transform shadow-sm">
                <div className="relative">
                  <svg className="w-8 h-8 text-amber-700" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 7h-1.2l-.3-1.2C18.1 4.3 16.7 3 15 3H9C7.3 3 5.9 4.3 5.5 5.8L5.2 7H4c-1.1 0-2 .9-2 2v9c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm-5-2c.6 0 1 .4 1.1 1l.2.8l-8.6.2.2-.8c.1-.6.5-1.2 1.1-1.2h6z" />
                  </svg>
                  <div className="absolute -top-1 -right-1 flex flex-col -space-y-1">
                    <div className="w-5 h-3.5 bg-emerald-500 rounded-[2px] transform rotate-12 flex items-center justify-center shadow-xs">
                      <div className="w-2.5 h-1.5 border border-emerald-300 rounded-[1px]"></div>
                    </div>
                    <div className="w-5 h-3.5 bg-emerald-600 rounded-[2px] transform -rotate-12 flex items-center justify-center shadow-xs ml-1">
                      <div className="w-2.5 h-1.5 border border-emerald-400 rounded-[1px]"></div>
                    </div>
                  </div>
                </div>
              </div>
              <span className="text-[11px] text-slate-500 font-bold leading-tight">Stock<br/>Rewards</span>
            </div>
          </div>
        </div>

        {/* Wallet Balance Card */}
        <div 
          onClick={onAddMoneyClick}
          className="bg-white border border-slate-100 rounded-[28px] p-5 mb-8 shadow-sm flex items-center justify-between cursor-pointer active:scale-[0.98] transition-all"
        >
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center border border-slate-50">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-slate-500 font-medium">Wallet Bal</span>
              <span className="text-slate-900 font-bold text-lg">₹0.09</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex flex-col items-end mr-1">
              <span className="text-slate-900 font-black text-sm leading-none">Add</span>
              <span className="text-slate-900 font-black text-sm leading-none mt-1">Money</span>
            </div>
            <svg className="w-5 h-5 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
          </div>
        </div>

        {showDevPopup && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setShowDevPopup(false)}
          >
            <div className="bg-white rounded-[32px] p-8 w-full max-w-xs shadow-2xl transform animate-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96 1.414l-.726 2.383a2 2 0 01-3.666 0l-.726-2.383a2 2 0 00-1.96-1.414l-2.387.477a2 2 0 00-1.022.547l-1.41 1.41a2 2 0 01-2.828-2.828l1.41-1.41a2 2 0 00.547-1.022l.477-2.387a2 2 0 00-1.414-1.96L2.383 9.428a2 2 0 010-3.666l2.383-.726a2 2 0 001.414-1.96l.477-2.387a2 2 0 012.828-2.828l1.41 1.41a2 2 0 001.022.547l2.387.477a2 2 0 001.96-1.414l.726-2.383a2 2 0 013.666 0l.726 2.383a2 2 0 001.96 1.414l2.387-.477a2 2 0 001.022-.547l1.41-1.41a2 2 0 012.828 2.828l-1.41 1.41a2 2 0 00-.547 1.022l-.477-2.387a2 2 0 00-1.414-1.96l2.383.726a2 2 0 010 3.666l-2.383.726a2 2 0 00-1.414-1.96l-.477-2.387a2 2 0 01-2.828 2.828l-1.41-1.41z" /></svg>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2">Coming Soon!</h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">We're working hard to bring this feature to you. Stay tuned!</p>
                <button onClick={() => setShowDevPopup(false)} className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl active:scale-95 transition-transform">Got it</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-100 px-4 py-2 flex items-center justify-between z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col items-center text-emerald-600">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
          <span className="text-[10px] font-bold mt-1">Home</span>
        </div>
        <div onClick={onMarketClick} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4" /></svg>
          <span className="text-[10px] font-medium mt-1">Market</span>
        </div>
        <div onClick={onPortfolioClick} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          <span className="text-[10px] font-medium mt-1">Portfolio</span>
        </div>
        <div onClick={triggerDevPopup} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <span className="text-[10px] font-medium mt-1">Futures</span>
        </div>
        <div onClick={triggerDevPopup} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform relative">
          <div className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full"></div>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-[10px] font-medium mt-1">Options</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
