
import React, { useState } from 'react';

interface NotificationsMenuProps {
  onBack: () => void;
}

const NotificationsMenu: React.FC<NotificationsMenuProps> = ({ onBack }) => {
  const [watchlistAlert, setWatchlistAlert] = useState(true);

  return (
    <div className="flex flex-col h-screen bg-white overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="px-4 py-6 flex items-center sticky top-0 bg-white z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 active:scale-90 transition-transform">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="flex-1 text-center text-xl font-bold text-slate-900 mr-8">Notifications</h1>
      </div>

      <div className="px-5 pt-8">
        {/* Price Alert Card */}
        <div className="bg-[#f8fbff]/80 border border-slate-50 rounded-[28px] p-6 mb-4 flex items-center justify-between shadow-sm cursor-pointer active:scale-[0.98] transition-all">
          <div className="flex items-center space-x-5">
            <div className="w-10 h-10 flex items-center justify-center relative">
              <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <div className="absolute -bottom-0 -right-1 bg-white rounded-full p-0.5">
                <svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                </svg>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900 leading-tight">Price Alert</span>
              <span className="text-sm text-slate-400 font-medium mt-1">Create Customised price alerts</span>
            </div>
          </div>
          <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </div>

        {/* Watchlist & Portfolio alert Card */}
        <div className="bg-[#f8fbff]/80 border border-slate-50 rounded-[28px] p-6 mb-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-5">
            <div className="w-10 h-10 flex items-center justify-center">
              <svg className="w-8 h-8 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            </div>
            <div className="flex flex-col flex-1 pr-4">
              <span className="text-xl font-bold text-slate-900 leading-tight">Watchlist & Portfolio alert</span>
              <span className="text-sm text-slate-400 font-medium mt-1 leading-relaxed">
                Get price alerts for all cryptos on your watchlist and portfolio
              </span>
            </div>
          </div>
          <button 
            onClick={() => setWatchlistAlert(!watchlistAlert)}
            className={`w-16 h-9 rounded-full relative transition-colors duration-300 flex-shrink-0 ${watchlistAlert ? 'bg-[#1b8a53]' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 w-7 h-7 bg-white rounded-full transition-all duration-300 ${watchlistAlert ? 'left-8' : 'left-1'} shadow-md`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationsMenu;
