'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '../app/home.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className={`${styles.utilityBar} ${isScrolled ? styles.hidden : ''}`}>
        <div className={`container ${styles.utilityContent}`}>
          <span className={styles.hideOnMobile}>Jacksonville&apos;s Trusted Dog Resort</span>
          <div className={styles.utilityLinks}>
            <a href="tel:5551234567">(555) 123-4567</a>
            <span>1234 Dogwood Lane, Jacksonville FL</span>
          </div>
        </div>
      </div>

      <header id="main-navbar" className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
        <div className="container">
          <div className={styles.navContent}>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <div className={styles.logoWrapper}>
                <div className={styles.logo}>
                  <span className={styles.logoBark}>Bark</span>
                  <span className={styles.logoAmp}>&amp;</span>
                  <span className={styles.logoBunk}>Bunk</span>
                </div>
                <div className={styles.logoSubtext}>Dog Daycare &amp; Boarding</div>
              </div>
            </Link>
            
            {/* Desktop Links */}
            <div className={`${styles.navLinks} ${styles.desktopOnly}`}>
              <Link href="/services">Play &amp; Stay</Link>
              <Link href="/#facility">Our Space</Link>
              <Link href="/#reviews">Reviews</Link>
              <Link href="/#contact" className={styles.navCta}>Book Now</Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button 
              className={styles.mobileMenuBtn} 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className={styles.mobileDrawer}>
            <nav className={styles.mobileDrawerNav}>
              <Link href="/services" onClick={() => setIsMobileMenuOpen(false)}>Play &amp; Stay</Link>
              <Link href="/#facility" onClick={() => setIsMobileMenuOpen(false)}>Our Space</Link>
              <Link href="/#reviews" onClick={() => setIsMobileMenuOpen(false)}>Reviews</Link>
              <Link href="/#contact" className={styles.navCta} onClick={() => setIsMobileMenuOpen(false)}>Book Now</Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
