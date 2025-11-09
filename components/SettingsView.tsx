import React from 'react';
import type { Theme, TextSize } from '../types';
import { THEMES } from '../constants';
import CheckIcon from './icons/CheckIcon';

interface SettingsViewProps {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  currentTextSize: TextSize;
  onTextSizeChange: (size: TextSize) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ currentTheme, onThemeChange, currentTextSize, onTextSizeChange }) => {
  const textSizes: { label: string; value: TextSize }[] = [
    { label: 'S', value: 'sm' },
    { label: 'M', value: 'base' },
    { label: 'L', value: 'lg' },
    { label: 'XL', value: 'xl' },
    { label: '2XL', value: '2xl' },
    { label: '3XL', value: '3xl' },
    { label: '4XL', value: '4xl' },
  ];

  return (
    <div className="h-full overflow-y-auto p-6 font-bold">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-10 text-center">Settings</h1>

        <div className="mb-10">
          <h2 className="text-2xl mb-4 text-gray-300">Appearance</h2>
          <div className="p-6 bg-black/20 rounded-2xl border border-white/10">
            <h3 className="mb-4">Theme</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {Object.entries(THEMES).map(([themeKey, themeValue]) => {
                const themeName = themeKey.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                const isActive = currentTheme === themeKey;
                return (
                  <button
                    key={themeKey}
                    onClick={() => onThemeChange(themeKey as Theme)}
                    className={`relative flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${isActive ? 'ring-2 ring-offset-2 ring-offset-black/50 ' + themeValue.accent.replace('text-','ring-') : 'bg-white/5 hover:bg-white/10'}`}
                  >
                    <span className={`w-8 h-8 rounded-full ${themeValue.main.split(' ')[0]}`}></span>
                    <span>{themeName}</span>
                    {isActive && <CheckIcon className={`absolute top-2 right-2 w-5 h-5 ${themeValue.accent}`} />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl mb-4 text-gray-300">Accessibility</h2>
          <div className="p-6 bg-black/20 rounded-2xl border border-white/10">
            <h3 className="mb-4">Text Size</h3>
            <div className="flex flex-wrap justify-center bg-gray-700/50 rounded-xl p-2 gap-2">
              {textSizes.map(({ label, value }) => (
                <button
                  key={value}
                  onClick={() => onTextSizeChange(value)}
                  className={`flex-grow px-5 py-2 rounded-lg transition-colors ${currentTextSize === value ? 'bg-blue-600 text-white' : 'hover:bg-gray-600/50 text-gray-300'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;