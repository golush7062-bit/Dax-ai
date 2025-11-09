import React, { useState, useEffect } from 'react';

const Notification: React.FC<{ message: string, color?: string }> = ({ message, color = 'bg-green-500' }) => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        setVisible(true);
    }, []);
    return (
        <div className={`fixed top-5 left-1/2 -translate-x-1/2 ${color} text-white px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}>
            {message}
        </div>
    );
}

export default Notification;
