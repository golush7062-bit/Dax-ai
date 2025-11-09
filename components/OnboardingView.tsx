
import React, { useState } from 'react';
import AnimatedLogo from './AnimatedLogo';
import ChatIcon from './icons/ChatIcon';
import ExploreIcon from './icons/ExploreIcon';
import SettingsIcon from './icons/SettingsIcon';
import SendIcon from './icons/SendIcon';
import SearchIcon from './icons/SearchIcon';

interface OnboardingViewProps {
    onComplete: () => void;
    themeClasses: { card: string; accent: string; button: string; };
}

const MockChatInput: React.FC<{ themeClasses: { button: string } }> = ({ themeClasses }) => (
    <div className="w-full max-w-xs bg-black/30 rounded-full p-2 flex items-center gap-2 mt-4 border border-white/10 animate-slide-in-up" style={{ animationDelay: '300ms' }}>
        <p className="flex-grow text-left pl-3 text-gray-300 text-sm overflow-hidden whitespace-nowrap">
            <span className="typing-text" style={{ '--caret-color': 'transparent' } as React.CSSProperties}>
                Plan a trip to the Swiss Alps
            </span>
            <span className="typing-cursor" style={{ '--caret-color': 'white' } as React.CSSProperties}></span>
        </p>
        <button className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center ${themeClasses.button}`}>
            <SendIcon className="w-4 h-4" />
        </button>
    </div>
);

const MockSearchInput: React.FC<{ themeClasses: { button: string } }> = ({ themeClasses }) => (
    <div className="w-full max-w-xs bg-black/30 rounded-full p-2 flex items-center gap-2 mt-4 border border-white/10 animate-slide-in-up" style={{ animationDelay: '300ms' }}>
        <p className="flex-grow text-left pl-3 text-gray-300 text-sm overflow-hidden whitespace-nowrap">
            <span className="typing-text" style={{ '--caret-color': 'transparent' } as React.CSSProperties}>
                What are the latest AI breakthroughs?
            </span>
            <span className="typing-cursor" style={{ '--caret-color': 'white' } as React.CSSProperties}></span>
        </p>
         <button className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center ${themeClasses.button}`}>
            <SearchIcon className="w-4 h-4" />
        </button>
    </div>
);


const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete, themeClasses }) => {
    const [step, setStep] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    const onboardingSteps = [
        {
            icon: <AnimatedLogo size="medium" />,
            title: "Welcome to Dax AI",
            description: "Your next-gen assistant, supercharged by Google's Gemini engine for unparalleled intelligence and speed.",
            interactiveElement: null
        },
        {
            icon: <ChatIcon className="w-16 h-16" />,
            title: "Conversational Power",
            description: "Engage in natural, human-like conversations. Ask complex questions, brainstorm ideas, or just chat.",
            interactiveElement: <MockChatInput themeClasses={themeClasses} />
        },
        {
            icon: <ExploreIcon className="w-16 h-16" />,
            title: "Explore with Intelligence",
            description: "DaxPlore connects you to the web, delivering grounded, up-to-date answers with cited sources.",
            interactiveElement: <MockSearchInput themeClasses={themeClasses} />
        },
        {
            icon: <SettingsIcon className="w-16 h-16" />,
            title: "Make It Yours",
            description: "Customize your experience with unique themes and adjustable text sizes for ultimate comfort and style.",
            interactiveElement: null
        }
    ];

    const handleNext = () => {
        if (step < onboardingSteps.length - 1) {
            setStep(prev => prev + 1);
        } else {
            handleComplete();
        }
    };

    const handleComplete = () => {
        setIsExiting(true);
        setTimeout(onComplete, 500); // Wait for fade-out animation
    };

    const currentStep = onboardingSteps[step];

    return (
        <div className={`fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex flex-col items-center justify-center p-6 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
            <div className={`w-full max-w-md text-center flex flex-col items-center ${themeClasses.card} p-8 rounded-3xl border border-white/10 shadow-2xl`}>
                <div key={step} className="flex flex-col items-center">
                    <div className={`mb-8 ${themeClasses.accent} flex items-center justify-center animate-slide-in-up`}>
                        {currentStep.icon}
                    </div>
                    <h1 className="text-3xl font-extrabold mb-3 animate-slide-in-up" style={{ animationDelay: '100ms' }}>{currentStep.title}</h1>
                    <p className="text-gray-300 mb-6 min-h-[48px] animate-slide-in-up" style={{ animationDelay: '200ms' }}>{currentStep.description}</p>
                    <div className="min-h-[60px]">
                        {currentStep.interactiveElement}
                    </div>
                </div>

                <div className="flex justify-center gap-3 mb-10">
                    {onboardingSteps.map((_, index) => (
                        <div key={index} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === step ? `scale-125 ${themeClasses.button}` : 'bg-gray-600'}`}></div>
                    ))}
                </div>

                <button
                    onClick={handleNext}
                    className={`w-full py-3 rounded-lg font-bold text-lg transition-transform transform hover:scale-105 ${themeClasses.button}`}
                >
                    {step === onboardingSteps.length - 1 ? "Get Started" : "Next"}
                </button>
            </div>
        </div>
    );
};

export default OnboardingView;