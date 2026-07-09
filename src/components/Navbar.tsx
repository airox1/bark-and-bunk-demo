'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import styles from '../app/home.module.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(null);
  const pathname = usePathname();

  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Handle focus trapping and keyboard navigation within the mobile drawer
  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const drawerElement = drawerRef.current;
    if (!drawerElement) return;

    // Focus the first focusable element inside the drawer
    const focusableElements = drawerElement.querySelectorAll<HTMLElement>(
      'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (firstElement) {
      firstElement.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape key closes the menu and returns focus to trigger
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuTriggerRef.current?.focus();
        return;
      }

      // Tab trapping
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  // Return focus to menu trigger button when the drawer is closed by any means (e.g. click overlay, click link, etc.)
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (wasOpenRef.current && !isMobileMenuOpen) {
      menuTriggerRef.current?.focus();
    }
    wasOpenRef.current = isMobileMenuOpen;
  }, [isMobileMenuOpen]);

  // Handle Cross-Page Hash Scrolling
  // When a user navigates from Home to Facility#space, Next.js often forgets to scroll down.
  // This hook catches the route change, waits for render, and forces the scroll instantly (auto)
  // so the user doesn't see the page scroll all the way from the top.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      if (pathname === '/services' && ['daycare', 'boarding', 'spa', 'top'].includes(hash)) {
        // Tell the Services page to update its tabs
        window.dispatchEvent(new HashChangeEvent('hashchange'));
        setTimeout(() => {
          document.getElementById(hash === 'top' ? 'top' : 'services-tabs')?.scrollIntoView({ behavior: 'auto' });
        }, 100);
      } else {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' });
        }, 300);
      }
    }
  }, [pathname]);

  const toggleMobileDropdown = (menu: string) => {
    setMobileDropdownOpen(mobileDropdownOpen === menu ? null : menu);
  };

  // Custom click handler for dropdown links
  // This solves the issue where clicking a dropdown link while *already* on the page does nothing.
  const handleDropdownClick = (e: React.MouseEvent<HTMLAnchorElement>, targetPath: string, hash: string) => {
    setIsMobileMenuOpen(false); // Always close mobile menu

    // If we are already on the page we are trying to navigate to
    if (pathname === targetPath) {
      e.preventDefault(); // Stop Next.js from intercepting
      window.history.pushState(null, '', `${targetPath}#${hash}`); // Manually update the URL bar
      
      if (targetPath === '/services' && ['daycare', 'boarding', 'spa', 'top'].includes(hash)) {
        // Trigger the Services tab script manually
        window.dispatchEvent(new HashChangeEvent('hashchange'));
        // Use smooth scrolling because they are clicking from within the same page
        document.getElementById(hash === 'top' ? 'top' : 'services-tabs')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Smooth scroll natively
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    // If targetPath is a different page, we do nothing and let Next.js <Link> handle the navigation natively!
  };

  return (
    <header>
      <div className={styles.utilityBar}>
        <div className={`container ${styles.utilityContent}`}>
          <span className={styles.hideOnMobile}>Jacksonville&apos;s Trusted Dog Resort</span>
          <div className={styles.utilityLinks}>
            <a href="tel:5551234567">(555) 123-4567</a>
            <span>1234 Dogwood Lane, Jacksonville FL</span>
          </div>
        </div>
      </div>

      <div id="main-navbar" className={styles.navbar}>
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
              
              {/* Play & Stay Dropdown */}
              <div className={styles.navDropdown}>
                <Link href="/services">Play &amp; Stay</Link>
                <div className={styles.navDropdownMenu}>
                  <Link href="/services#top" onClick={(e) => handleDropdownClick(e, '/services', 'top')} className={styles.navDropdownItem}>The First Step</Link>
                  <Link href="/services#daycare" onClick={(e) => handleDropdownClick(e, '/services', 'daycare')} className={styles.navDropdownItem}>Daycare</Link>
                  <Link href="/services#boarding" onClick={(e) => handleDropdownClick(e, '/services', 'boarding')} className={styles.navDropdownItem}>Luxury Boarding</Link>
                  <Link href="/services#spa" onClick={(e) => handleDropdownClick(e, '/services', 'spa')} className={styles.navDropdownItem}>Spa &amp; Add-ons</Link>
                </div>
              </div>

              {/* Facility & Safety Dropdown */}
              <div className={styles.navDropdown}>
                <Link href="/facility">Facility &amp; Safety</Link>
                <div className={styles.navDropdownMenu}>
                  <Link href="/facility#space" onClick={(e) => handleDropdownClick(e, '/facility', 'space')} className={styles.navDropdownItem}>The Space</Link>
                  <Link href="/facility#protocols" onClick={(e) => handleDropdownClick(e, '/facility', 'protocols')} className={styles.navDropdownItem}>Behind the Scenes</Link>
                  <Link href="/facility#emergency" onClick={(e) => handleDropdownClick(e, '/facility', 'emergency')} className={styles.navDropdownItem}>Emergency Preparedness</Link>
                </div>
              </div>

              {/* Policies & FAQ Dropdown */}
              <div className={styles.navDropdown}>
                <Link href="/faq">Policies &amp; FAQ</Link>
                <div className={styles.navDropdownMenu}>
                  <Link href="/faq#intake" onClick={(e) => handleDropdownClick(e, '/faq', 'intake')} className={styles.navDropdownItem}>Before Your First Visit</Link>
                  <Link href="/faq#faq" onClick={(e) => handleDropdownClick(e, '/faq', 'faq')} className={styles.navDropdownItem}>Frequently Asked Questions</Link>
                </div>
              </div>

              <Link href="/book" className={styles.navCta}>Book Now</Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button 
              ref={menuTriggerRef}
              className={styles.mobileMenuBtn} 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`${styles.mobileOverlay} ${isMobileMenuOpen ? styles.mobileOverlayOpen : ''}`} 
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu Drawer */}
      <div 
        ref={drawerRef}
        className={`${styles.mobileDrawer} ${isMobileMenuOpen ? styles.mobileDrawerOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <button 
          className={styles.drawerCloseBtn}
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <nav className={styles.mobileDrawerNav}>
          
          {/* Play & Stay Accordion */}
          <div className={styles.mobileDropdownGroup}>
            <button className={styles.mobileDropdownHeader} onClick={() => toggleMobileDropdown('services')}>
              Play &amp; Stay
              <ChevronDown size={20} style={{ transform: mobileDropdownOpen === 'services' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>
            <div className={`${styles.mobileDropdownMenu} ${mobileDropdownOpen === 'services' ? styles.open : ''}`}>
              <Link href="/services#top" onClick={(e) => handleDropdownClick(e, '/services', 'top')} className={styles.mobileDropdownItem}>The First Step</Link>
              <Link href="/services#daycare" onClick={(e) => handleDropdownClick(e, '/services', 'daycare')} className={styles.mobileDropdownItem}>Daycare</Link>
              <Link href="/services#boarding" onClick={(e) => handleDropdownClick(e, '/services', 'boarding')} className={styles.mobileDropdownItem}>Luxury Boarding</Link>
              <Link href="/services#spa" onClick={(e) => handleDropdownClick(e, '/services', 'spa')} className={styles.mobileDropdownItem}>Spa &amp; Add-ons</Link>
            </div>
          </div>

          {/* Facility Accordion */}
          <div className={styles.mobileDropdownGroup}>
            <button className={styles.mobileDropdownHeader} onClick={() => toggleMobileDropdown('facility')}>
              Facility &amp; Safety
              <ChevronDown size={20} style={{ transform: mobileDropdownOpen === 'facility' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>
            <div className={`${styles.mobileDropdownMenu} ${mobileDropdownOpen === 'facility' ? styles.open : ''}`}>
              <Link href="/facility#space" onClick={(e) => handleDropdownClick(e, '/facility', 'space')} className={styles.mobileDropdownItem}>The Space</Link>
              <Link href="/facility#protocols" onClick={(e) => handleDropdownClick(e, '/facility', 'protocols')} className={styles.mobileDropdownItem}>Behind the Scenes</Link>
              <Link href="/facility#emergency" onClick={(e) => handleDropdownClick(e, '/facility', 'emergency')} className={styles.mobileDropdownItem}>Emergency Preparedness</Link>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className={styles.mobileDropdownGroup}>
            <button className={styles.mobileDropdownHeader} onClick={() => toggleMobileDropdown('faq')}>
              Policies &amp; FAQ
              <ChevronDown size={20} style={{ transform: mobileDropdownOpen === 'faq' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>
            <div className={`${styles.mobileDropdownMenu} ${mobileDropdownOpen === 'faq' ? styles.open : ''}`}>
              <Link href="/faq#intake" onClick={(e) => handleDropdownClick(e, '/faq', 'intake')} className={styles.mobileDropdownItem}>Before Your First Visit</Link>
              <Link href="/faq#faq" onClick={(e) => handleDropdownClick(e, '/faq', 'faq')} className={styles.mobileDropdownItem}>Frequently Asked Questions</Link>
            </div>
          </div>

          <Link href="/book" className={styles.navCta} onClick={() => setIsMobileMenuOpen(false)} style={{ marginTop: '1.5rem', display: 'inline-block', textAlign: 'center' }}>Book Now</Link>
        </nav>
      </div>
    </header>
  );
}
