import React, { useEffect, useState, useRef } from 'react';

interface ParallaxElementProps {
  children: React.ReactNode;
  speed?: number; // 0.5 = half scroll speed, -0.5 = reverse direction
  className?: string;
  disableOnMobile?: boolean;
}

export const ParallaxElement: React.FC<ParallaxElementProps> = ({ 
  children, 
  speed = 0.2, 
  className = "",
  disableOnMobile = true
}) => {
  const [offset, setOffset] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Basic interaction observer to only animate when near viewport
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { rootMargin: "100px" });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (disableOnMobile && window.innerWidth < 768) return;
    if (!isVisible) return;

    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        // Calculate relative position to viewport center for smoother effect
        const scrollPosition = window.pageYOffset;
        // Simple parallax: move based on scroll
        setOffset(scrollPosition * speed);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, disableOnMobile, isVisible]);

  return (
    <div 
      ref={ref}
      className={`will-change-transform ${className}`}
      style={{ 
        transform: `translateY(${offset}px)`,
        transition: 'transform 0.1s linear' // smoothing
      }}
    >
      {children}
    </div>
  );
};