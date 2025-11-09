import React from 'react';

const BubbleBackground: React.FC = React.memo(() => {
    // Create an array of a fixed size to render multiple bubbles for a dense effect
    const bubbles = Array.from({ length: 25 });

    return (
        <div className="bubble-wrapper" aria-hidden="true">
            {bubbles.map((_, index) => (
                <div key={index} className="bubble" />
            ))}
        </div>
    );
});

export default BubbleBackground;
