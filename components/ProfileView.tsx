
import React, { useState, useEffect } from 'react';
import { DAILY_TOKEN_ALLOWANCE, AVATAR_OPTIONS } from '../constants';
import type { SubscriptionPlan, TokenUsageRecord } from '../types';
import Notification from './Notification';

interface ProfileViewProps {
  isLoggedIn: boolean;
  onLoginToggle: () => void;
  themeClasses: { card: string; button: string };
  email: string;
  onEmailChange: (email: string) => void;
  username: string;
  onUsernameChange: (username: string) => void;
  avatar: string;
  onAvatarChange: (avatar: string) => void;
  tokens: number;
  lastTokenReset: number;
  subscriptionPlan: SubscriptionPlan | null;
  tokenUsageHistory: TokenUsageRecord[];
}

const formatTimeRemaining = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m remaining`;
}

const AvatarModal: React.FC<{ onSelect: (avatar: string) => void, onClose: () => void }> = ({ onSelect, onClose }) => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={onClose}>
        <div className="bg-gray-800 p-6 rounded-2xl max-w-sm w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-center mb-4">Choose your Avatar</h2>
            <div className="grid grid-cols-6 gap-3">
                {AVATAR_OPTIONS.map(avatar => (
                    <button 
                        key={avatar} 
                        onClick={() => { onSelect(avatar); onClose(); }} 
                        className="text-4xl rounded-full bg-gray-700/50 hover:bg-gray-600 aspect-square flex items-center justify-center transition-transform transform hover:scale-110"
                    >
                        {avatar}
                    </button>
                ))}
            </div>
        </div>
    </div>
);

const ProfileView: React.FC<ProfileViewProps> = ({ 
    isLoggedIn, onLoginToggle, themeClasses, 
    email, onEmailChange, 
    username, onUsernameChange,
    avatar, onAvatarChange,
    tokens, lastTokenReset,
    subscriptionPlan,
    tokenUsageHistory
}) => {
  const [emailInput, setEmailInput] = useState(email);
  const [usernameInput, setUsernameInput] = useState(username);
  const [timeRemaining, setTimeRemaining] = useState('');
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
      setEmailInput(email);
      setUsernameInput(username);
  }, [email, username, isLoggedIn]);
  
  useEffect(() => {
      const updateTimer = () => {
          const oneDay = 24 * 60 * 60 * 1000;
          const timeSinceReset = Date.now() - lastTokenReset;
          const remaining = oneDay - timeSinceReset;
          if (remaining > 0) {
              setTimeRemaining(formatTimeRemaining(remaining));
          } else {
              setTimeRemaining('resets soon');
          }
      };
      
      updateTimer();
      const timerInterval = setInterval(updateTimer, 1000);

      return () => clearInterval(timerInterval);

  }, [lastTokenReset]);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim() || !emailInput.trim()) {
        showNotification("Please fill all fields");
        return;
    }
    onUsernameChange(usernameInput);
    onEmailChange(emailInput);
    onLoginToggle();
    showNotification('Congratulations! Profile created.');
  };

  const handleProfileSave = (e: React.FormEvent) => {
      e.preventDefault();
      onEmailChange(emailInput);
      onUsernameChange(usernameInput);
      showNotification('Profile updated successfully!');
  }

  return (
    <>
      {notification && <Notification message={notification} />}
      {isAvatarModalOpen && <AvatarModal onSelect={onAvatarChange} onClose={() => setIsAvatarModalOpen(false)} />}
      <div className="h-full flex flex-col items-center justify-center p-6 text-center">
        <div className={`w-full max-w-sm p-6 rounded-2xl ${themeClasses.card} border border-white/10`}>
          {isLoggedIn ? (
            <>
              <button onClick={() => setIsAvatarModalOpen(true)} className="w-28 h-28 text-7xl rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white/20 bg-white/10 transition-transform transform hover:scale-110 hover:border-blue-400">
                {avatar}
              </button>
              <h1 className="text-2xl font-bold mb-1">Welcome, {username || 'User'}</h1>
              <p className="text-gray-400 mb-2 truncate">{email || 'No email set'}</p>
              <p className="text-blue-400 mb-6 font-bold">{subscriptionPlan || 'Free Tier'}</p>

              <div className="bg-black/20 rounded-xl p-4 mb-6 text-left">
                  <h2 className="font-bold text-lg mb-2">Daily Usage</h2>
                  <div className="w-full bg-gray-600 rounded-full h-2.5 mb-2">
                      <div className="bg-blue-500 h-2.5 rounded-full" style={{width: `${(tokens/DAILY_TOKEN_ALLOWANCE) * 100}%`}}></div>
                  </div>
                  <p className="text-sm font-bold">{tokens} / {DAILY_TOKEN_ALLOWANCE} tokens remaining</p>
                  <p className="text-xs text-gray-400">Resets in: {timeRemaining}</p>
              </div>

              <div className="bg-black/20 rounded-xl p-4 mb-6 text-left">
                <h2 className="font-bold text-lg mb-2">Usage History</h2>
                <div className="max-h-32 overflow-y-auto space-y-2 pr-2">
                  {tokenUsageHistory && tokenUsageHistory.length > 0 ? (
                    tokenUsageHistory.map((record, index) => (
                      <div key={index} className="flex justify-between items-center bg-gray-700/50 p-2 rounded-lg text-sm">
                        <div className="flex-grow mr-2 overflow-hidden">
                          <p className="font-semibold truncate" title={record.message}>{record.message}</p>
                          <p className="text-xs text-gray-400">{new Date(record.timestamp).toLocaleString()}</p>
                        </div>
                        <span className="font-bold text-blue-400 whitespace-nowrap">-{record.cost} tokens</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4">No recent usage.</p>
                  )}
                </div>
              </div>
              
              <form onSubmit={handleProfileSave} className="space-y-3 mb-6">
                  <input 
                      type="text"
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      placeholder="Enter your username"
                      className="w-full bg-gray-700/50 text-white placeholder-gray-400 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                  />
                  <input 
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full bg-gray-700/50 text-white placeholder-gray-400 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                  />
                  <button type="submit" className={`w-full py-2 rounded-lg font-bold text-md ${themeClasses.button}`}>
                      Save Profile
                  </button>
              </form>

              <button
                onClick={onLoginToggle}
                className={`w-full py-3 rounded-lg font-bold text-lg bg-red-600 hover:bg-red-700 text-white transition-colors`}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <h1 className="text-4xl font-extrabold mb-4">Create Your Profile</h1>
              <p className="text-gray-400 mb-6">
                Choose an avatar and create your profile to get started.
              </p>

              <button onClick={() => setIsAvatarModalOpen(true)} className="w-24 h-24 text-6xl rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-white/20 bg-white/10 transition-transform transform hover:scale-110 hover:border-blue-400">
                {avatar}
              </button>

              <form onSubmit={handleSignUp} className="space-y-4">
                <input 
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Enter your username"
                    required
                    className="w-full bg-gray-700/50 text-white placeholder-gray-400 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                />
                <input 
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-gray-700/50 text-white placeholder-gray-400 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                />
                <button
                  type="submit"
                  className={`w-full py-3 rounded-lg font-bold text-lg ${themeClasses.button}`}
                >
                  Create Profile
                </button>
              </form>
              <p className="text-xs text-gray-500 pt-4">By continuing, you agree to our Terms of Service.</p>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default ProfileView;
