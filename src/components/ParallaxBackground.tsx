'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from '@/app/home.module.css';

export default function ParallaxBackground({ imageUrl }: { imageUrl: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      
      // Only animate if the element is inside the viewport (plus a small buffer)
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        // Calculate offset. The multiplier (0.3) controls the parallax speed.
        // A positive offset moves the image down as you scroll down, creating depth.
        const scrollPos = window.innerHeight - rect.top;
        setOffsetY(scrollPos * 0.3);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial call to set position immediately on mount
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={styles.ctaBackgroundWrapper} 
      ref={containerRef} 
      style={{ overflow: 'hidden', position: 'absolute', inset: 0, zIndex: 0 }}
    >
      {/* The inner div is made much taller than the container (inset: -30%) 
          so that it can shift vertically without exposing the edges. */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: '-30%', 
          transform: `translateY(${offsetY}px)`, 
          willChange: 'transform',
          transition: 'transform 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94)' // Smooths out the scroll jitter
        }}
      >
        <Image 
          src={imageUrl} 
          alt="Parallax Background" 
          fill 
          style={{ objectFit: 'cover' }} 
          priority={false} 
        />
      </div>
      <div className={styles.ctaOverlayFull}></div>
    </div>
  );
}
