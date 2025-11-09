import React from 'react';
import AnimatedLogo from './AnimatedLogo';

interface TypingIndicatorProps {
  themeClasses: { card: string; accent: string };
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({ themeClasses }) => {
  return (
    <div className="flex justify-start mb-4">
      <div
        className={`flex items-center gap-3 max-w-md p-3 rounded-2xl ${themeClasses.card} rounded-bl-none animate-fade-in`}
      >
        <AnimatedLogo size="small" />
        <div className="flex items-center space-x-1.5">
          <div
            className={`h-2.5 w-2.5 rounded-full ${themeClasses.accent.replace(
              'text-',
              'bg-'
            )} animate-scale-wave`}
            style={{ animationDelay: '0s' }}
          ></div>
          <div
            className={`h-2.5 w-2.5 rounded-full ${themeClasses.accent.replace(
              'text-',
              'bg-'
            )} animate-scale-wave`}
            style={{ animationDelay: '0.2s' }}
          ></div>
          <div
            className={`h-2.5 w-2.5 rounded-full ${themeClasses.accent.replace(
              'text-',
              'bg-'
            )} animate-scale-wave`}
            style={{ animationDelay: '0.4s' }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
