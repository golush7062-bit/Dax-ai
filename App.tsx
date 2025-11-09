
import React, { useState, useEffect } from 'react';
import { Page, Theme, TextSize, SubscriptionPlan, TokenUsageRecord } from './types';
import { THEMES, DAILY_TOKEN_ALLOWANCE, TOKEN_COST_PER_MESSAGE, AVATAR_OPTIONS } from './constants';
import BottomNav from './components/BottomNav';
import ChatView from './components/ChatView';
import DaxPloreView from './components/DaxPloreView';
import PricingView from './components/PricingView';
import SettingsView from './components/SettingsView';
import ProfileView from './components/ProfileView';
import OnboardingView from './components/OnboardingView';
import BubbleBackground from './components/BubbleBackground';
import SplashScreen from './components/SplashScreen';

const PageContent: React.FC<{ isVisible: boolean; children: React.ReactNode }> = ({ isVisible, children }) => (
    <div className={`w-full h-full transition-opacity duration-300 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ display: isVisible ? 'block' : 'none' }}>
        {children}
    </div>
);


function App() {
  const [page, setPage] = useState<Page>(Page.Chat);
  const [theme, setTheme] = useState<Theme>('colorful');
  const [textSize, setTextSize] = useState<TextSize>('base');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [avatar, setAvatar] = useState<string>(AVATAR_OPTIONS[0]);
  const [tokens, setTokens] = useState<number>(DAILY_TOKEN_ALLOWANCE);
  const [lastTokenReset, setLastTokenReset] = useState<number>(Date.now());
  const [subscriptionPlan, setSubscriptionPlan] = useState<SubscriptionPlan | null>(null);
  const [tokenUsageHistory, setTokenUsageHistory] = useState<TokenUsageRecord[]>([]);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(false);
  const [showSplashScreen, setShowSplashScreen] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
        setShowSplashScreen(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('dax-theme');
    const savedTextSize = localStorage.getItem('dax-textSize');
    const savedLoginStatus = localStorage.getItem('dax-isLoggedIn');
    const savedEmail = localStorage.getItem('dax-userEmail');
    const savedUsername = localStorage.getItem('dax-username');
    const savedAvatar = localStorage.getItem('dax-avatar');
    const savedTokens = localStorage.getItem('dax-tokens');
    const savedLastReset = localStorage.getItem('dax-lastTokenReset');
    const savedPlan = localStorage.getItem('dax-subscriptionPlan');
    const savedHistory = localStorage.getItem('dax-tokenUsageHistory');
    const savedOnboarding = localStorage.getItem('dax-hasCompletedOnboarding');

    if (savedTheme) setTheme(savedTheme as Theme);
    if (savedTextSize) setTextSize(savedTextSize as TextSize);
    if (savedLoginStatus) setIsLoggedIn(JSON.parse(savedLoginStatus));
    if (savedEmail) setUserEmail(savedEmail);
    if (savedUsername) setUsername(savedUsername);
    if (savedAvatar) setAvatar(savedAvatar);
    if (savedTokens) setTokens(JSON.parse(savedTokens));
    if (savedLastReset) setLastTokenReset(JSON.parse(savedLastReset));
    if (savedPlan) setSubscriptionPlan(savedPlan as SubscriptionPlan);
    if (savedHistory) setTokenUsageHistory(JSON.parse(savedHistory));
    if (savedOnboarding) setHasCompletedOnboarding(JSON.parse(savedOnboarding));
  }, []);

  useEffect(() => {
    localStorage.setItem('dax-theme', theme);
    localStorage.setItem('dax-textSize', textSize);
    localStorage.setItem('dax-isLoggedIn', JSON.stringify(isLoggedIn));
    localStorage.setItem('dax-userEmail', userEmail);
    localStorage.setItem('dax-username', username);
    localStorage.setItem('dax-avatar', avatar);
    localStorage.setItem('dax-tokens', JSON.stringify(tokens));
    localStorage.setItem('dax-lastTokenReset', JSON.stringify(lastTokenReset));
    localStorage.setItem('dax-subscriptionPlan', subscriptionPlan || '');
    localStorage.setItem('dax-tokenUsageHistory', JSON.stringify(tokenUsageHistory));
    localStorage.setItem('dax-hasCompletedOnboarding', JSON.stringify(hasCompletedOnboarding));
  }, [theme, textSize, isLoggedIn, userEmail, username, avatar, tokens, lastTokenReset, subscriptionPlan, tokenUsageHistory, hasCompletedOnboarding]);

  useEffect(() => {
    const checkTokenReset = () => {
      const oneDay = 24 * 60 * 60 * 1000;
      if (Date.now() - lastTokenReset > oneDay) {
        setTokens(DAILY_TOKEN_ALLOWANCE);
        setLastTokenReset(Date.now());
      }
    };
    const interval = setInterval(checkTokenReset, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [lastTokenReset]);

  const handleMessageSent = (message: string) => {
      setTokens(prev => Math.max(0, prev - TOKEN_COST_PER_MESSAGE));
      const newRecord: TokenUsageRecord = {
        timestamp: Date.now(),
        cost: TOKEN_COST_PER_MESSAGE,
        message: message.length > 100 ? message.substring(0, 100) + '...' : message,
      };
      setTokenUsageHistory(prev => [newRecord, ...prev].slice(0, 50));
  }
  
  const handleSubscribe = (plan: SubscriptionPlan) => {
    setSubscriptionPlan(plan);
  };

  const themeClasses = THEMES[theme];
  const textSizeClass = `text-${textSize}`;
  const themeNameClass = `theme-${theme}`;

  return (
    <>
      {showSplashScreen && <SplashScreen />}
      <div className={`min-h-screen w-full font-sans antialiased flex flex-col transition-opacity duration-500 ${showSplashScreen ? 'opacity-0' : 'opacity-100'} ${themeClasses.main} ${textSizeClass} ${themeNameClass} relative`}>
        <BubbleBackground />
        {!hasCompletedOnboarding && <OnboardingView onComplete={() => setHasCompletedOnboarding(true)} themeClasses={themeClasses} />}
        <main className="flex-grow flex flex-col overflow-hidden pt-12 relative z-10">
            <PageContent isVisible={page === Page.Chat}>
                <ChatView themeClasses={themeClasses} tokens={tokens} onMessageSent={handleMessageSent} />
            </PageContent>
            <PageContent isVisible={page === Page.DaxPlore}>
                <DaxPloreView themeClasses={themeClasses} />
            </PageContent>
            <PageContent isVisible={page === Page.Pricing}>
                 <PricingView themeClasses={themeClasses} onSubscribe={handleSubscribe} currentPlan={subscriptionPlan} />
            </PageContent>
            <PageContent isVisible={page === Page.Settings}>
                <SettingsView currentTheme={theme} onThemeChange={setTheme} currentTextSize={textSize} onTextSizeChange={setTextSize} />
            </PageContent>
            <PageContent isVisible={page === Page.Profile}>
                <ProfileView 
                  isLoggedIn={isLoggedIn} 
                  onLoginToggle={() => setIsLoggedIn(!isLoggedIn)} 
                  themeClasses={themeClasses} 
                  email={userEmail} 
                  onEmailChange={setUserEmail}
                  username={username}
                  onUsernameChange={setUsername}
                  avatar={avatar}
                  onAvatarChange={setAvatar}
                  tokens={tokens} 
                  lastTokenReset={lastTokenReset} 
                  subscriptionPlan={subscriptionPlan}
                  tokenUsageHistory={tokenUsageHistory}
                />
            </PageContent>
        </main>
        <BottomNav currentPage={page} onNavigate={setPage} themeClasses={themeClasses} />
      </div>
    </>
  );
}

export default App;
