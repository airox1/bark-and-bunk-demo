'use client';

import React, { useEffect, useRef } from 'react';

interface ScrollRevealWrapperProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  id?: string;
}

export default function ScrollRevealWrapper({ children, className = '', as = 'div', id }: ScrollRevealWrapperProps) {
  const Component: any = as;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <Component ref={ref} className={`reveal ${className}`} id={id}>
      {children}
    </Component>
  );
}
