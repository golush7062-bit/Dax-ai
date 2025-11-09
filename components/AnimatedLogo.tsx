import React from 'react';

interface AnimatedLogoProps {
    size: 'large' | 'medium' | 'small';
}

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ size }) => {
    const sizeClasses = {
        large: {
            padding: 'p-2',
            innerPadding: 'px-8 py-4',
            textSize: 'text-8xl md:text-9xl',
        },
        medium: {
            padding: 'p-1.5',
            innerPadding: 'px-7 py-2',
            textSize: 'text-5xl',
        },
        small: {
            padding: 'p-1',
            innerPadding: 'px-4 py-1',
            textSize: 'text-2xl',
        }
    }
    const { padding, innerPadding, textSize } = sizeClasses[size];

    return (
        <div className={`rounded-3xl ios-animated-bg ${padding}`}>
            <div className={`bg-black rounded-2xl ${innerPadding}`}>
                <h1 className={`${textSize} font-extrabold animated-text-gradient`}>
                    Dax<span className="font-light">.ai</span>
                </h1>
            </div>
        </div>
    );
};

export default AnimatedLogo;