
import React, { useState, useCallback, useMemo } from 'react';
import { AppScreen } from './types';
import PINScreen from './components/PINScreen';
import Dashboard from './components/Dashboard';
import Market from './components/Market';
import Portfolio from './components/Portfolio';
import SellSelection from './components/SellSelection';
import BankConfirmation from './components/BankConfirmation';
import OTPVerification from './components/OTPVerification';
import Web3Coins from './components/Web3Coins';
import AddMoney from './components/AddMoney';
import PaymentMethod from './components/PaymentMethod';
import ProfileSettings from './components/ProfileSettings';
import SettingsMenu from './components/SettingsMenu';
import NotificationsMenu from './components/NotificationsMenu';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.PIN);
  const [sellAmount, setSellAmount] = useState<string>('0');
  const [depositAmount, setDepositAmount] = useState<string>('500');
  const [otpRetryCount, setOtpRetryCount] = useState<number>(0);

  const sessionPortfolioValue = useMemo(() => {
    // Range updated to 164000 - 168500
    return Math.floor(Math.random() * (168500 - 164000 + 1)) + 164000;
  }, []);

  const sessionBtcPrice = useMemo(() => {
    return Math.floor(Math.random() * (8200000 - 8000000 + 1)) + 8000000;
  }, []);

  const handlePINSuccess = useCallback(() => {
    setCurrentScreen(AppScreen.DASHBOARD);
  }, []);

  const handleStartSell = useCallback(() => {
    setCurrentScreen(AppScreen.SELL_SELECTION);
  }, []);

  const handleConfirmAmount = useCallback((amount: string) => {
    setSellAmount(amount);
    setCurrentScreen(AppScreen.BANK_CONFIRMATION);
  }, []);

  const handleBankVerified = useCallback(() => {
    setCurrentScreen(AppScreen.OTP_VERIFICATION);
  }, []);

  const handleBackToDashboard = useCallback(() => {
    setCurrentScreen(AppScreen.DASHBOARD);
  }, []);

  const handleOpenMarket = useCallback(() => {
    setCurrentScreen(AppScreen.MARKET);
  }, []);

  const handleOpenPortfolio = useCallback(() => {
    setCurrentScreen(AppScreen.PORTFOLIO);
  }, []);

  const handleBackToSell = useCallback(() => {
    setCurrentScreen(AppScreen.SELL_SELECTION);
  }, []);

  const handleOpenWeb3 = useCallback(() => {
    setCurrentScreen(AppScreen.WEB3_COINS);
  }, []);

  const handleOpenAddMoney = useCallback(() => {
    setCurrentScreen(AppScreen.ADD_MONEY);
  }, []);

  const handleConfirmDepositAmount = useCallback((amount: string) => {
    setDepositAmount(amount);
    setCurrentScreen(AppScreen.PAYMENT_METHOD);
  }, []);

  const handleBackToAddMoney = useCallback(() => {
    setCurrentScreen(AppScreen.ADD_MONEY);
  }, []);

  const handleOpenProfile = useCallback(() => {
    setCurrentScreen(AppScreen.PROFILE_SETTINGS);
  }, []);

  const handleOpenSettingsMenu = useCallback(() => {
    setCurrentScreen(AppScreen.SETTINGS_MENU);
  }, []);

  const handleOpenNotifications = useCallback(() => {
    setCurrentScreen(AppScreen.NOTIFICATIONS);
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.PIN:
        return <PINScreen onSuccess={handlePINSuccess} />;
      case AppScreen.DASHBOARD:
        return (
          <Dashboard 
            portfolioValue={sessionPortfolioValue}
            onSellClick={handleStartSell} 
            onWeb3Click={handleOpenWeb3} 
            onAddMoneyClick={handleOpenAddMoney}
            onMarketClick={handleOpenMarket}
            onPortfolioClick={handleOpenPortfolio}
            onProfileClick={handleOpenProfile}
          />
        );
      case AppScreen.MARKET:
        return (
          <Market 
            onHomeClick={handleBackToDashboard}
            onPortfolioClick={handleOpenPortfolio}
          />
        );
      case AppScreen.PORTFOLIO:
        return (
          <Portfolio 
            currentValue={sessionPortfolioValue}
            onHomeClick={handleBackToDashboard}
            onMarketClick={handleOpenMarket}
          />
        );
      case AppScreen.SELL_SELECTION:
        return (
          <SellSelection 
            maxAmount={sessionPortfolioValue}
            btcPrice={sessionBtcPrice}
            onBack={handleBackToDashboard} 
            onConfirm={handleConfirmAmount} 
          />
        );
      case AppScreen.BANK_CONFIRMATION:
        return (
          <BankConfirmation 
            onBack={handleBackToSell}
            onConfirm={handleBankVerified}
          />
        );
      case AppScreen.OTP_VERIFICATION:
        return (
          <OTPVerification 
            amount={sellAmount} 
            retryCount={otpRetryCount}
            onUpdateRetryCount={setOtpRetryCount}
            onCancel={handleBackToDashboard} 
          />
        );
      case AppScreen.WEB3_COINS:
        return (
          <Web3Coins onBack={handleBackToDashboard} />
        );
      case AppScreen.ADD_MONEY:
        return (
          <AddMoney 
            onBack={handleBackToDashboard} 
            onConfirm={handleConfirmDepositAmount} 
          />
        );
      case AppScreen.PAYMENT_METHOD:
        return (
          <PaymentMethod 
            amount={depositAmount} 
            onBack={handleBackToAddMoney} 
            onClose={handleBackToDashboard}
          />
        );
      case AppScreen.PROFILE_SETTINGS:
        return (
          <ProfileSettings 
            onBack={handleBackToDashboard} 
            onHomeClick={handleBackToDashboard}
            onMarketClick={handleOpenMarket}
            onPortfolioClick={handleOpenPortfolio}
            onSettingsClick={handleOpenSettingsMenu}
            onNotificationsClick={handleOpenNotifications}
          />
        );
      case AppScreen.SETTINGS_MENU:
        return (
          <SettingsMenu 
            onBack={handleOpenProfile} 
          />
        );
      case AppScreen.NOTIFICATIONS:
        return (
          <NotificationsMenu 
            onBack={handleOpenProfile} 
          />
        );
      default:
        return <Dashboard 
          portfolioValue={sessionPortfolioValue}
          onSellClick={handleStartSell} 
          onWeb3Click={handleOpenWeb3} 
          onAddMoneyClick={handleOpenAddMoney}
          onMarketClick={handleOpenMarket}
          onPortfolioClick={handleOpenPortfolio}
          onProfileClick={handleOpenProfile}
        />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white relative overflow-hidden shadow-2xl">
      {renderScreen()}
    </div>
  );
};

export default App;
