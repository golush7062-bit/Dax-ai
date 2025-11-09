import React from 'react';
import { Page } from '../types';
import ChatIcon from './icons/ChatIcon';
import ExploreIcon from './icons/ExploreIcon';
import PricingIcon from './icons/PricingIcon';
import SettingsIcon from './icons/SettingsIcon';
import ProfileIcon from './icons/ProfileIcon';

interface BottomNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  themeClasses: { accent: string };
}

const NavItem: React.FC<{
  label: string;
  page: Page;
  Icon: React.ElementType;
  isActive: boolean;
  onNavigate: (page: Page) => void;
  themeClasses: { accent: string };
}> = React.memo(({ label, page, Icon, isActive, onNavigate, themeClasses }) => {
  const activeClass = isActive ? `${themeClasses.accent}` : 'text-gray-400';
  return (
    <button
      onClick={() => onNavigate(page)}
      className="flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-300 font-bold"
    >
      <Icon className={`w-6 h-6 mb-1 ${activeClass}`} />
      <span className={`text-xs ${activeClass}`}>{label}</span>
    </button>
  );
});

const BottomNav: React.FC<BottomNavProps> = ({ currentPage, onNavigate, themeClasses }) => {
  const navItems = [
    { label: 'Chat', page: Page.Chat, Icon: ChatIcon },
    { label: 'DaxPlore', page: Page.DaxPlore, Icon: ExploreIcon },
    { label: 'Pricing', page: Page.Pricing, Icon: PricingIcon },
    { label: 'Settings', page: Page.Settings, Icon: SettingsIcon },
    { label: 'Profile', page: Page.Profile, Icon: ProfileIcon },
  ];

  return (
    <nav className="w-full bg-black/20 backdrop-blur-sm border-t border-white/10 pb-4 relative z-10">
      <div className="flex justify-around max-w-lg mx-auto">
        {navItems.map((item) => (
          <NavItem
            key={item.page}
            {...item}
            isActive={currentPage === item.page}
            onNavigate={onNavigate}
            themeClasses={themeClasses}
          />
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;