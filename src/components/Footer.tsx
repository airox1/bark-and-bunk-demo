import React from 'react';
import Link from 'next/link';
import styles from '../app/home.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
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
            <p className={styles.footerBio}>Jacksonville&apos;s highest standard for structured daycare and luxury boarding. Not a chaotic free-for-all. A second home.</p>
          </div>
          
          <div className={styles.footerLinks}>
            <h3>Services</h3>
            <Link href="/services">Play &amp; Stay</Link>
            <Link href="/services">Luxury Boarding</Link>
            <Link href="/services">Grooming</Link>
            <Link href="/facility">Facility &amp; Safety</Link>
            <Link href="/faq">Policies &amp; FAQ</Link>
          </div>
          
          <div className={styles.footerContact}>
            <h3>Contact Us</h3>
            <p>1234 Dogwood Lane</p>
            <p>Jacksonville, FL 32256</p>
            <p>(555) 123-4567</p>
            <p>hello@barkandbunk.com</p>
          </div>
          
          <div className={styles.footerHours}>
            <h3>Hours</h3>
            <p><strong>Mon - Fri:</strong> 6:30 AM - 7:00 PM</p>
            <p><strong>Saturday:</strong> 8:00 AM - 5:00 PM</p>
            <p><strong>Sunday:</strong> Boarding Pickup Only</p>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <p>&copy; {new Date().getFullYear()} Bark &amp; Bunk. All rights reserved. Licensed &amp; Insured.</p>
        </div>
      </div>
    </footer>
  );
}
