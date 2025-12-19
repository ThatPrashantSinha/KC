import React, { useState } from 'react';

interface Coin {
  id: string;
  symbol: string;
  name: string;
  price: string;
  change: string;
  up: boolean;
  icon: string;
  color?: string;
}

interface MarketProps {
  onHomeClick: () => void;
  onPortfolioClick: () => void;
}

const allCoins: Coin[] = [
  { id: 'btc', symbol: 'BTC', name: 'Bitcoin', price: '₹81,76,304', change: '+1.91%', up: true, icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png' },
  { id: 'eth', symbol: 'ETH', name: 'Ethereum', price: '₹2,71,781', change: '+2.95%', up: true, icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png' },
  { id: 'bnb', symbol: 'BNB', name: 'Binance Coin', price: '₹78,759.58', change: '+2.00%', up: true, icon: 'https://cryptologos.cc/logos/bnb-bnb-logo.png' },
  { id: 'xrp', symbol: 'XRP', name: 'Ripple', price: '₹172.9300', change: '+0.73%', up: true, icon: 'https://cryptologos.cc/logos/xrp-xrp-logo.png' },
];

const topGainers: Coin[] = [
  { id: 'light', symbol: 'LIGHT', name: 'Bitlight', price: '₹195.0199', change: '+41.76%', up: true, icon: 'https://img.icons8.com/color/96/lightning-bolt.png', color: 'bg-black' },
  { id: 'f', symbol: 'F', name: 'SynFutures', price: '₹0.69046', change: '+27.18%', up: true, icon: 'https://img.icons8.com/fluency/96/cube.png', color: 'bg-cyan-50' },
];

const topLosers: Coin[] = [
  { id: 'zora', symbol: 'ZORA', name: 'ZORA', price: '₹3.679300', change: '12.45%', up: false, icon: 'https://img.icons8.com/fluency/96/sphere.png', color: 'bg-indigo-50' },
  { id: 'hmstr', symbol: 'HMSTR', name: 'Hamster Kombat', price: '₹0.020890', change: '10.34%', up: false, icon: 'https://img.icons8.com/color/96/hamster.png', color: 'bg-yellow-50' },
  { id: 'vra', symbol: 'VRA', name: 'Verasity', price: '₹0.028839', change: '8.14%', up: false, icon: 'https://img.icons8.com/color/96/v.png', color: 'bg-rose-50' },
  { id: 'myria', symbol: 'MYRIA', name: 'Myria', price: '₹0.0068675', change: '6.62%', up: false, icon: 'https://img.icons8.com/ios-filled/100/m.png', color: 'bg-black' },
  { id: 'hippo', symbol: 'HIPPO', name: 'sudeng', price: '₹0.085600', change: '5.39%', up: false, icon: 'https://img.icons8.com/color/96/hippo.png', color: 'bg-slate-100' },
  { id: 'aitech', symbol: 'AITECH', name: 'Solidus Ai Tech', price: '₹0.96201', change: '6.14%', up: false, icon: 'https://img.icons8.com/color/96/brain-storm.png', color: 'bg-slate-900' },
  { id: 'giggle', symbol: 'GIGGLE', name: 'Giggle Fund', price: '₹5,508', change: '8.29%', up: false, icon: 'https://img.icons8.com/color/96/lol.png', color: 'bg-sky-50' },
];

const tabs = ['All', 'Top Gainers', 'Top Losers', 'Watchlist', 'Tokens'];

const Market: React.FC<MarketProps> = ({ onHomeClick, onPortfolioClick }) => {
  const [activeTab, setActiveTab] = useState('Top Losers');

  const getVisibleCoins = () => {
    switch (activeTab) {
      case 'Top Gainers': return topGainers;
      case 'Top Losers': return topLosers;
      default: return allCoins;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-black text-slate-900">Crypto</h1>
        <button className="p-2 text-slate-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-6 px-6 overflow-x-auto no-scrollbar border-b border-slate-50 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 text-[15px] font-bold whitespace-nowrap relative transition-colors ${
              activeTab === tab ? 'text-slate-900' : 'text-slate-400'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-900 animate-in fade-in slide-in-from-bottom-1 duration-200"></div>
            )}
          </button>
        ))}
      </div>

      {/* Coin List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-20 relative">
        <div className="animate-in fade-in duration-300">
          {getVisibleCoins().map((coin) => (
            <div key={coin.id} className="flex items-center justify-between py-4 group active:bg-slate-50 rounded-2xl transition-colors">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-full overflow-hidden flex items-center justify-center p-0.5 border border-slate-50 shadow-sm ${coin.color || 'bg-white'}`}>
                  <img src={coin.icon} alt={coin.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-slate-900 leading-tight uppercase">{coin.symbol}</span>
                  <span className="text-[13px] text-slate-400 font-medium">{coin.name}</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-bold text-slate-900 text-[15px]">{coin.price}</span>
                <div className={`flex items-center text-[13px] font-bold ${coin.up ? 'text-emerald-500' : 'text-rose-400'}`}>
                  <svg className={`w-3 h-3 mr-0.5 ${!coin.up ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 14l5-5 5 5H7z" />
                  </svg>
                  {coin.up ? '+' : ''}{coin.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Sort Button */}
        <div className="sticky bottom-6 flex justify-center pointer-events-none">
          <button className="bg-[#6ef0ab] text-slate-900 font-bold py-2.5 px-6 rounded-2xl flex items-center space-x-2 shadow-xl shadow-emerald-100 pointer-events-auto active:scale-95 transition-transform">
            <span>Sort</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Market Summary Banner */}
      <div className="px-6 py-4 flex items-center justify-between border-t border-slate-50 bg-white">
        <span className="text-[14px] font-bold text-slate-900">Market is up in the last 24H</span>
        <div className="flex items-center text-emerald-500 font-bold text-[14px]">
           <svg className="w-3 h-3 mr-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5H7z" /></svg>
           0.58%
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-100 px-4 py-2 flex items-center justify-between z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <div onClick={onHomeClick} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          <span className="text-[10px] font-medium mt-1">Home</span>
        </div>
        <div className="flex flex-col items-center text-emerald-600">
          <div className="flex space-x-0.5 items-end h-5 mb-1">
            <div className="w-[3px] h-2 bg-emerald-600 rounded-full"></div>
            <div className="w-[3px] h-4 bg-emerald-600 rounded-full"></div>
            <div className="w-[3px] h-3 bg-emerald-600 rounded-full"></div>
          </div>
          <span className="text-[10px] font-bold">Market</span>
        </div>
        <div onClick={onPortfolioClick} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          <span className="text-[10px] font-medium mt-1">Portfolio</span>
        </div>
        <div className="flex flex-col items-center text-slate-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <span className="text-[10px] font-medium mt-1">Futures</span>
        </div>
        <div className="flex flex-col items-center text-slate-400 relative">
          <div className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full"></div>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-[10px] font-medium mt-1">Options</span>
        </div>
        <div className="border border-amber-600 rounded-lg px-2 py-1 flex items-center space-x-1 cursor-pointer">
           <svg className="w-3.5 h-3.5 text-amber-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
           <span className="text-amber-600 text-[10px] font-black uppercase tracking-tighter">PRO</span>
        </div>
      </div>
    </div>
  );
};

export default Market;