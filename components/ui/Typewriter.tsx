import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  delay?: number;
  className?: string;
  startDelay?: number;
}

export const Typewriter: React.FC<TypewriterProps> = ({ 
  text, 
  delay = 50, 
  className = "",
  startDelay = 0
}) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setHasStarted(true);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [startDelay]);

  useEffect(() => {
    if (!hasStarted) return;

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text, hasStarted]);

  return (
    <span className={`${className}`}>
      {currentText}
      <span className="inline-block w-[2px] h-[1em] bg-ebit-highlight ml-1 animate-blink align-middle"></span>
    </span>
  );
};