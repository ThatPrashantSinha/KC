
import React from 'react';

interface ProfileSettingsProps {
  onBack: () => void;
  onHomeClick: () => void;
  onMarketClick: () => void;
  onPortfolioClick: () => void;
  onSettingsClick: () => void;
  onNotificationsClick: () => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ 
  onBack, 
  onHomeClick, 
  onMarketClick, 
  onPortfolioClick, 
  onSettingsClick,
  onNotificationsClick
}) => {
  const settingsItems = [
    { icon: 'bell', title: 'Notification', sub: 'Create customized price alerts', action: onNotificationsClick },
    { icon: 'hexagon', title: 'Settings', sub: 'Edit security or display settings', action: onSettingsClick },
    { icon: 'gift', title: 'Refer & Earn', sub: 'Get rewards for every referral' },
  ];

  const helpItems = [
    { icon: 'target', title: 'Help & Support', sub: 'Contact us for any queries' },
    { icon: 'x', title: 'Follow us on X', sub: 'Stay up-to-date on the latest updates' },
    { icon: 'youtube', title: 'Subscribe on YouTube', sub: 'Check out our latest videos' },
    { icon: 'telegram', title: 'Join us on Telegram', sub: 'Participate in community discussions' },
    { icon: 'star', title: 'Rate Us', sub: 'Tell us what you think' },
    { icon: 'info', title: 'About CoinSwitch', sub: 'v9.0.0' },
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'bell': return <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2zm6-6V10a6 6 0 0 0-9.33-5.04l-.67-.67V4a1 1 0 0 0-2 0v.29l-.67.67A5.96 5.96 0 0 0 4 10v6l-2 2v1h16v-1l-2-2z" /></svg>;
      case 'hexagon': return <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" /><circle cx="12" cy="12" r="3" /></svg>;
      case 'gift': return <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.5 2.5 0 0 0-5 0c0 .35.07.69.18 1H11c.11-.31.18-.65.18-1a2.5 2.5 0 0 0-5 0c0 .35.07.69.18 1H4a2 2 0 0 0-2 2v2a2 2 0 0 0 1 1.72V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8.28c.59-.35 1-.99 1-1.72V8a2 2 0 0 0-2-2zM9 5a.5.5 0 0 1 1 0c0 .5-.67 1.5-1 1.5S8 5.5 8 5a.5.5 0 0 1 1 0zm6 0a.5.5 0 0 1 1 0c0 .5-.67 1.5-1 1.5S14 5.5 14 5a.5.5 0 0 1 1 0zM4 8h16v2H4V8z" /></svg>;
      case 'target': return <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;
      case 'x': return <svg className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
      case 'youtube': return <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z"/></svg>;
      case 'telegram': return <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.98-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.13-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>;
      case 'star': return <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
      case 'info': return <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white overflow-y-auto no-scrollbar">
      {/* Top Bar Navigation */}
      <div className="px-4 py-6 flex items-center justify-between sticky top-0 bg-white z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 active:scale-90 transition-transform">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-slate-900">Profile</h1>
        <button className="p-2 text-slate-900 active:scale-90 transition-transform">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
      </div>

      {/* User Identity Section */}
      <div className="flex flex-col items-center px-6 pt-2 pb-10">
        <div className="w-32 h-32 rounded-full bg-[#3ee495] flex items-center justify-center border-2 border-emerald-50 mb-6 shadow-sm overflow-hidden">
          <svg viewBox="0 0 100 100" className="w-24 h-24 text-slate-800">
            <circle cx="50" cy="50" r="48" fill="none" />
            <path d="M30 40 C30 38, 32 38, 32 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M68 40 C68 38, 70 38, 70 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M48 45 L40 65" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M40 75 Q60 85 80 65" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-1 tracking-tight">MAMTA DEVI</h2>
        <p className="text-slate-900 font-semibold mb-1">+919717122896</p>
        <p className="text-slate-900 font-medium">mamtasinha7678@gmail.com</p>
      </div>

      {/* Section Dividers and Content */}
      <div className="bg-slate-50/30 rounded-t-[40px] px-6 pt-10 pb-24 border-t border-slate-100">
        {/* Account Information Section */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-1">Account Information</h2>
          <p className="text-sm text-slate-400 font-medium mb-6">All your profile related information</p>
        </div>

        {/* App Settings */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-1">App Settings</h2>
          <p className="text-xs text-slate-400 font-medium mb-6">Get the best out of your CoinSwitch profile</p>
          
          <div className="space-y-4">
            {settingsItems.map((item, idx) => (
              <div 
                key={idx} 
                onClick={item.action}
                className={`bg-white border border-slate-100 rounded-2xl p-4 flex items-center justify-between shadow-sm active:scale-[0.98] transition-all ${item.action ? 'cursor-pointer' : ''}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                    {getIcon(item.icon)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800">{item.title}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{item.sub}</span>
                  </div>
                </div>
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            ))}
          </div>
        </div>

        {/* How can we help? */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-1">How can we help?</h2>
          <p className="text-xs text-slate-400 font-medium mb-6">We're here for you 24x7</p>
          
          <div className="space-y-4">
            {helpItems.map((item, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center justify-between shadow-sm active:scale-[0.98] transition-all">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                    {getIcon(item.icon)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800">{item.title}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{item.sub}</span>
                  </div>
                </div>
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            ))}
          </div>
        </div>

        {/* Logout Button */}
        <button className="w-full py-4 border border-slate-100 rounded-2xl text-emerald-600 font-bold text-lg hover:bg-slate-50 transition-colors active:scale-95 shadow-sm">
          Logout
        </button>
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
        <div onClick={onPortfolioClick} className="flex flex-col items-center text-slate-400 cursor-pointer active:scale-95 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          <span className="text-[10px] font-medium mt-1">Portfolio</span>
        </div>
        <div className="flex flex-col items-center text-slate-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <span className="text-[10px] font-medium mt-1">Futures</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
