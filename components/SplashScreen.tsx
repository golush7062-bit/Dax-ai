
import React from 'react';

const SplashScreen: React.FC = () => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black animate-splash-fade-out">
            <div className="relative flex items-end">
                {/* Icon */}
                <div className="animate-logo-icon-piece">
                    <svg width="80" height="80" viewBox="0 0 100 100">
                        <path d="M0 50C0 22.3858 22.3858 0 50 0L85.3553 0L14.6447 70.7107L0 70.7107L0 50Z" fill="white"/>
                        <path d="M100 50C100 77.6142 77.6142 100 50 100L29.2893 100L100 29.2893L100 50Z" fill="white"/>
                    </svg>
                </div>
                {/* Text container */}
                <div className="flex items-end text-7xl font-extrabold text-white ml-4">
                    <div className="overflow-hidden">
                        <span className="inline-block animate-logo-dax-piece">Dax</span>
                    </div>
                    <div className="overflow-hidden">
                        <span className="inline-block font-light animate-logo-ai-piece">.ai</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SplashScreen;
