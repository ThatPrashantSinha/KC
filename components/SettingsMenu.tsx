
import React, { useState } from 'react';

interface SettingsMenuProps {
  onBack: () => void;
}

const SettingsMenu: React.FC<SettingsMenuProps> = ({ onBack }) => {
  const [biometric, setBiometric] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [earn, setEarn] = useState(false);

  const SettingCard = ({ icon, title, sub, state, setState }: any) => (
    <div className="bg-[#f8fbff]/80 border border-slate-50 rounded-[28px] p-6 mb-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 flex items-center justify-center">
          {icon}
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold text-slate-900 leading-tight">{title}</span>
          <span className="text-sm text-slate-400 font-medium mt-0.5">{sub}</span>
        </div>
      </div>
      <button 
        onClick={() => setState(!state)}
        className={`w-14 h-8 rounded-full relative transition-colors duration-300 ${state ? 'bg-emerald-500' : 'bg-slate-300'}`}
      >
        <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-300 ${state ? 'left-7' : 'left-1'} shadow-md`} />
      </button>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-white overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="px-4 py-6 flex items-center sticky top-0 bg-white z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 active:scale-90 transition-transform">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="flex-1 text-center text-xl font-bold text-slate-900 mr-8">Settings</h1>
      </div>

      <div className="px-5 pt-4">
        <SettingCard 
          icon={
            <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0112 3m0 0a10.003 10.003 0 0110.307 7.611 10.003 10.003 0 01-10.307 7.611M12 3v3m0 12v3m0-15a3 3 0 100 6 3 3 0 000-6zm-9 9h3m12 0h3" />
            </svg>
          }
          title="Biometric Login"
          sub="Login with your fingerprint"
          state={biometric}
          setState={setBiometric}
        />

        <SettingCard 
          icon={
            <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.38 5.38 0 01-4.4 2.26 5.4 5.4 0 01-4.4-9.5A9.01 9.01 0 0012 3z" />
            </svg>
          }
          title="Dark Mode"
          sub="Switch between dark and light mode"
          state={darkMode}
          setState={setDarkMode}
        />

        <SettingCard 
          icon={
            <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              <circle cx="12" cy="18" r="2" />
            </svg>
          }
          title="Earn on Cryptos"
          sub="All eligible coin will be staked to earn interest"
          state={earn}
          setState={setEarn}
        />
      </div>
    </div>
  );
};

export default SettingsMenu;
