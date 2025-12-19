import React from 'react';

interface Web3CoinsProps {
  onBack: () => void;
}

const Web3Coins: React.FC<Web3CoinsProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-screen bg-[#000000] text-white overflow-y-auto no-scrollbar">
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[60%] bg-indigo-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] right-[-10%] w-[60%] h-[50%] bg-purple-900/10 blur-[100px] rounded-full"></div>
      </div>

      {/* Header */}
      <div className="px-6 py-8 flex flex-col items-center relative z-10">
        <button 
          onClick={onBack}
          className="absolute left-6 top-9 p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h1 className="text-2xl font-bold tracking-tight mb-8">Web3 Coins</h1>

        {/* Feature Icons */}
        <div className="grid grid-cols-3 gap-8 w-full mb-10">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-3 shadow-inner">
               <svg className="w-6 h-6 text-indigo-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z"/></svg>
            </div>
            <p className="text-[11px] leading-tight text-slate-300 font-medium px-2">1,00,000+<br/>coins to trade</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-3">
               <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <p className="text-[11px] leading-tight text-slate-300 font-medium px-2">New coins<br/>listed hourly</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-3">
               <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <p className="text-[11px] leading-tight text-slate-300 font-medium px-2">Real-time<br/>risk monitoring</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="w-full relative px-1">
          <input 
            type="text" 
            placeholder="Search with Coin Address" 
            className="w-full bg-[#111111]/80 border border-white/5 rounded-2xl py-4 px-6 text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/30 transition-all"
            readOnly
          />
          <svg className="w-5 h-5 absolute right-6 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="flex-1 bg-black rounded-t-[40px] border-t border-white/5 p-6 relative z-10">
        
        {/* Tokenized Stocks */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-bold">Tokenized Stocks</h2>
              <div className="bg-indigo-500/20 p-0.5 rounded-full">
                <svg className="w-3.5 h-3.5 text-indigo-400" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              </div>
            </div>
            <button className="flex items-center space-x-1 bg-white/5 px-3 py-1 rounded-lg text-xs font-semibold text-slate-400">
              <span>Popular</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5H7z"/></svg>
            </button>
          </div>

          <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2">
            {/* TSLAX */}
            <div className="min-w-[150px] bg-gradient-to-b from-[#1a1c2e] to-[#0f101a] p-5 rounded-[28px] border border-white/5 shadow-xl relative overflow-hidden group">
              <div className="absolute top-4 right-4 bg-rose-500 rounded-full w-8 h-8 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <span className="text-white text-[10px] font-black">T</span>
              </div>
              <div className="mb-4">
                <h3 className="text-sm font-bold tracking-wide">TSLAX</h3>
                <p className="text-[10px] text-slate-500 font-medium">Tesla xStock</p>
              </div>
              <div>
                <p className="text-lg font-bold mb-1">₹45,139</p>
                <p className="text-[11px] font-bold text-emerald-400 flex items-center">
                  <svg className="w-2.5 h-2.5 mr-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5H7z"/></svg>
                  3.37%
                </p>
              </div>
            </div>

            {/* AAPLX */}
            <div className="min-w-[150px] bg-gradient-to-b from-[#1a1c2e] to-[#0f101a] p-5 rounded-[28px] border border-white/5 shadow-xl relative group">
              <div className="absolute top-4 right-4 bg-slate-700/50 rounded-full w-8 h-8 flex items-center justify-center backdrop-blur-md">
                 <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.96.95-2.06 2.15-3.45 2.15-1.35 0-1.8-.85-3.38-.85-1.58 0-2.07.83-3.37.85-1.3.02-2.51-1.32-3.48-2.28-1.95-1.93-3.44-5.46-3.44-8.8 0-5.38 3.5-8.22 6.8-8.22 1.76 0 3.03.62 3.96 1.05.77.36 1.13.55 1.58.55.38 0 .66-.1 1.34-.41.87-.41 2.37-1.19 4.47-1.19 1.43 0 3.42.44 4.8 2.02-3.04 1.78-2.55 5.86.32 7.1-.9 2.53-2.3 5.2-3.75 6.63zm-3.1-15.93c0-2.2-.01-4.35 2.1-5.91-.4.01-.84.02-1.28.02-2.13 0-4.04 1.35-4.8 3.12 1.95.2 3.98 1.45 3.98 2.77z"/></svg>
              </div>
              <div className="mb-4">
                <h3 className="text-sm font-bold tracking-wide">AAPLX</h3>
                <p className="text-[10px] text-slate-500 font-medium">Apple xStock</p>
              </div>
              <div>
                <p className="text-lg font-bold mb-1">₹25,089</p>
                <p className="text-[11px] font-bold text-emerald-400 flex items-center">
                  <svg className="w-2.5 h-2.5 mr-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5H7z"/></svg>
                  0.13%
                </p>
              </div>
            </div>

            {/* GOOGLX */}
            <div className="min-w-[150px] bg-gradient-to-b from-[#1a1c2e] to-[#0f101a] p-5 rounded-[28px] border border-white/5 shadow-xl relative group">
              <div className="absolute top-4 right-4 bg-indigo-600 rounded-full w-8 h-8 flex items-center justify-center">
                 <span className="text-white text-[10px] font-black">G</span>
              </div>
              <div className="mb-4">
                <h3 className="text-sm font-bold tracking-wide">GOOGLX</h3>
                <p className="text-[10px] text-slate-500 font-medium">Alphabet xS...</p>
              </div>
              <div>
                <p className="text-lg font-bold mb-1">₹28,472</p>
                <p className="text-[11px] font-bold text-emerald-400 flex items-center">
                  <svg className="w-2.5 h-2.5 mr-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5H7z"/></svg>
                  3.27%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Newly Launched */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-bold">Newly Launched</h2>
            <button className="flex items-center space-x-1 bg-white/5 px-3 py-1 rounded-lg text-xs font-semibold text-slate-400">
              <span>In Last 1D</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5H7z"/></svg>
            </button>
          </div>
          <p className="text-[10px] text-slate-500 mb-6 font-medium">These coins are relatively risky. Exercise caution while trading</p>

          <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2">
            {/* SPACEXAI */}
            <div className="min-w-[150px] bg-[#1a1c2e]/40 p-5 rounded-[28px] border border-white/5 backdrop-blur-sm relative group">
              <div className="absolute top-4 right-4 bg-white/5 rounded-full w-8 h-8 flex items-center justify-center">
                 <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </div>
              <div className="mb-4">
                <h3 className="text-sm font-bold tracking-wide">SPACEXAI</h3>
                <p className="text-[10px] text-slate-500 font-medium">SpaceXai*To...</p>
              </div>
              <div>
                <p className="text-lg font-bold mb-1">₹0.023067</p>
                <p className="text-[11px] font-bold text-emerald-400 flex items-center">
                  <svg className="w-2.5 h-2.5 mr-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5H7z"/></svg>
                  529.96%
                </p>
              </div>
            </div>

            {/* BEARCOIN */}
            <div className="min-w-[150px] bg-[#1a1c2e]/40 p-5 rounded-[28px] border border-white/5 backdrop-blur-sm relative group">
              <div className="absolute top-4 right-4 bg-amber-500 rounded-full w-8 h-8 flex items-center justify-center">
                 <span className="text-white text-[12px] font-black">B</span>
              </div>
              <div className="mb-4">
                <h3 className="text-sm font-bold tracking-wide">BEARCOIN</h3>
                <p className="text-[10px] text-slate-500 font-medium">bearcoin</p>
              </div>
              <div>
                <p className="text-lg font-bold mb-1">₹0.010538</p>
                <p className="text-[11px] font-bold text-emerald-400 flex items-center">
                  <svg className="w-2.5 h-2.5 mr-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5H7z"/></svg>
                  1.55K%
                </p>
              </div>
            </div>

            {/* ZKP */}
            <div className="min-w-[150px] bg-[#1a1c2e]/40 p-5 rounded-[28px] border border-white/5 backdrop-blur-sm relative group">
              <div className="absolute top-4 right-4 bg-white/5 rounded-full w-8 h-8 flex items-center justify-center">
                 <svg className="w-4 h-4 text-indigo-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
              </div>
              <div className="mb-4">
                <h3 className="text-sm font-bold tracking-wide">ZKP</h3>
                <p className="text-[10px] text-slate-500 font-medium">zkpass Chai...</p>
              </div>
              <div>
                <p className="text-lg font-bold mb-1">₹0.023752</p>
                <p className="text-[11px] font-bold text-emerald-400 flex items-center">
                  <svg className="w-2.5 h-2.5 mr-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5H7z"/></svg>
                  18.86%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Highly Volatile */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">Highly Volatile</h2>
            <button className="flex items-center space-x-1 bg-white/5 px-3 py-1 rounded-lg text-xs font-semibold text-slate-400">
              <span>In Last 4H</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5H7z"/></svg>
            </button>
          </div>
          <div className="h-32 bg-white/5 rounded-[28px] border border-dashed border-white/10 flex items-center justify-center">
            <p className="text-slate-600 text-xs font-medium">Scanning market for volatility...</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Web3Coins;