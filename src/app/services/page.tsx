'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './services.module.css';

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<'daycare' | 'boarding' | 'spa'>('daycare');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'daycare' || hash === 'boarding' || hash === 'spa') {
        setActiveTab(hash);
      }
    };

    // Run on initial load
    handleHashChange();

    // Listen for hash changes when already on the page
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <main className={styles.main}>
      {/* Header Section */}
      <section className={`${styles.headerBlock} ${styles.bgCream}`}>
        <svg className={styles.heroShape1} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M42.5,-65.4C55.2,-57.3,66,-44.6,71.2,-30.1C76.4,-15.6,76,0.6,70.9,15.1C65.8,29.6,56,42.5,43.2,52.2C30.4,61.9,15.2,68.4,-0.4,69.1C-16.1,69.7,-32.1,64.4,-44.8,54.5C-57.5,44.5,-66.9,29.9,-70.3,14C-73.8,-1.9,-71.4,-19,-63.1,-32.4C-54.8,-45.8,-40.7,-55.5,-26.6,-62.4C-12.5,-69.3,1.6,-73.4,15.3,-71.5C29.1,-69.6,42.5,-65.4,42.5,-65.4Z" transform="translate(100 100)" />
        </svg>
        <div className="container">
          <h1 className={styles.headerTitle}>Services &amp; Pricing</h1>
          <p className={styles.headerSubtext}>Transparent pricing. No hidden fees. Just real care from people who actually know your dog.</p>
        </div>
      </section>

      {/* Intake & Requirements Box */}
      <section className="container" id="top">
        <div className={styles.requirementsBox}>
          <h2 className={styles.reqTitle}>The First Step</h2>
          <p>Every dog must complete a behavioral evaluation before their first daycare or boarding stay. This ensures a safe, balanced pack for everyone.</p>
          <ul className={styles.reqList}>
            <li>
              <span className={styles.reqIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </span>
              Meet &amp; Greet Eval (~30 min): <strong>Free</strong>
            </li>
            <li>
              <span className={styles.reqIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </span>
              Up-to-date Rabies, DHPP, Bordetella
            </li>
            <li>
              <span className={styles.reqIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </span>
              Spayed/Neutered (if over 6 mos)
            </li>
          </ul>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-terracotta)', fontWeight: 'bold' }}>First-time customer? Enjoy 50% off your first full daycare day after passing the meet &amp; greet!</p>
          <button className="btn btn-primary" style={{ marginTop: '16px' }}>Schedule Evaluation</button>
        </div>
      </section>

      {/* Interactive Tabs UI */}
      <section className={styles.tabContainer} id="services-tabs" style={{ position: 'relative' }}>
        {/* Invisible anchors for native URL hash jumping without offset issues */}
        <div id="daycare" style={{ position: 'absolute', top: '-120px' }}></div>
        <div id="boarding" style={{ position: 'absolute', top: '-120px' }}></div>
        <div id="spa" style={{ position: 'absolute', top: '-120px' }}></div>
        <div className={styles.tabMenu}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'daycare' ? styles.active : ''}`}
            onClick={() => setActiveTab('daycare')}
          >
            Daycare
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'boarding' ? styles.active : ''}`}
            onClick={() => setActiveTab('boarding')}
          >
            Luxury Boarding
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'spa' ? styles.active : ''}`}
            onClick={() => setActiveTab('spa')}
          >
            Spa &amp; Add-ons
          </button>
        </div>

        {/* Tab Contents */}
        <div className="container">
          
          {/* Daycare Tab */}
          {activeTab === 'daycare' && (
            <div className={styles.tabContent}>
              <div className={styles.experienceLayout}>
                <div className={styles.storyCol}>
                  <h2 className={styles.storyTitle}>A Day in the Life</h2>
                  <p className={styles.storyText}>We don&apos;t believe in chaotic free-for-alls. Our daycare is structured to provide the perfect balance of physical exercise, mental stimulation, and crucial rest periods to prevent overstimulation.</p>
                  
                  <div className={styles.timeline}>
                    <div className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <span className={styles.time}>6:30am – 9:00am</span>
                      <div className={styles.activity}>Morning Arrivals</div>
                      <p className={styles.activityDesc}>Check-in and temperament check before joining the appropriate play group.</p>
                    </div>
                    <div className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <span className={styles.time}>9:00am – 11:30am</span>
                      <div className={styles.activity}>Structured Group Play</div>
                      <p className={styles.activityDesc}>Dogs are split by size and energy level in our climate-controlled or shaded outdoor yards.</p>
                    </div>
                    <div className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <span className={styles.time}>11:30am – 12:30pm</span>
                      <div className={styles.activity}>Mandatory Nap Time</div>
                      <p className={styles.activityDesc}>Quiet time in individual suites with fresh water to prevent exhaustion.</p>
                    </div>
                    <div className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <span className={styles.time}>12:30pm – 3:30pm</span>
                      <div className={styles.activity}>Afternoon Play</div>
                      <p className={styles.activityDesc}>Second round of supervised group play and enrichment activities.</p>
                    </div>
                    <div className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <span className={styles.time}>3:30pm – 7:00pm</span>
                      <div className={styles.activity}>Wind Down &amp; Pick-up</div>
                      <p className={styles.activityDesc}>Individual attention, relaxing, and getting ready to head home tired and happy.</p>
                    </div>
                  </div>
                </div>

                <div className={styles.pricingCol}>
                  <h3 className={styles.pricingHeader}>Daycare Rates</h3>
                  
                  <div className={styles.menuItem}>
                    <div className={styles.menuRow}>
                      <div className={styles.menuName}>Full Day <span className={styles.menuBadge}>Most Popular</span></div>
                      <div className={styles.menuPrice}>$32</div>
                    </div>
                    <div className={styles.menuDesc}>Up to 12.5 hours of supervised play and rest (6:30am - 7:00pm).</div>
                  </div>

                  <div className={styles.menuItem}>
                    <div className={styles.menuRow}>
                      <div className={styles.menuName}>Half Day</div>
                      <div className={styles.menuPrice}>$22</div>
                    </div>
                    <div className={styles.menuDesc}>Up to 5 hours of supervised play and rest periods.</div>
                  </div>

                  <div className={styles.menuItem}>
                    <div className={styles.menuRow}>
                      <div className={styles.menuName}>Weekly Pack</div>
                      <div className={styles.menuPrice}>$140</div>
                    </div>
                    <div className={styles.menuDesc}>Prepaid bundle of 5 full days. Save $20 overall.</div>
                  </div>

                  <div className={styles.menuItem}>
                    <div className={styles.menuRow}>
                      <div className={styles.menuName}>Monthly Member</div>
                      <div className={styles.menuPrice}>$480</div>
                    </div>
                    <div className={styles.menuDesc}>20 days per month. Rolls over up to 5 unused days.</div>
                  </div>
                  
                  <Link href="/book" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '24px' }}>Book Daycare</Link>
                </div>
              </div>
            </div>
          )}

          {/* Boarding Tab */}
          {activeTab === 'boarding' && (
            <div className={styles.tabContent}>
              <div className={styles.experienceLayout}>
                <div className={styles.storyCol}>
                  <h2 className={styles.storyTitle}>A Better Way to Board</h2>
                  <p className={styles.storyText}>We don&apos;t do stacked wire crates. Every overnight guest gets their own private suite with a raised cot. Our facility is staffed 24/7, meaning your dog is never left alone in an empty building.</p>
                  
                  <div className={styles.timeline}>
                    <div className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <span className={styles.time}>7:00pm – 9:00pm</span>
                      <div className={styles.activity}>Dinner &amp; Wind Down</div>
                      <p className={styles.activityDesc}>Meals are served in private suites, followed by a final evening potty break.</p>
                    </div>
                    <div className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <span className={styles.time}>9:00pm – 6:00am</span>
                      <div className={styles.activity}>Overnight Sleep</div>
                      <p className={styles.activityDesc}>Dogs sleep securely in their suites while our overnight staff monitors the facility.</p>
                    </div>
                    <div className={styles.timelineItem}>
                      <div className={styles.timelineDot}></div>
                      <span className={styles.time}>6:00am</span>
                      <div className={styles.activity}>Breakfast &amp; Morning Routine</div>
                      <p className={styles.activityDesc}>Breakfast is served, followed by a potty break before joining the day&apos;s play groups.</p>
                    </div>
                  </div>
                </div>

                <div className={styles.pricingCol}>
                  <h3 className={styles.pricingHeader}>Boarding Rates</h3>
                  
                  <div className={styles.menuItem}>
                    <div className={styles.menuRow}>
                      <div className={styles.menuName}>Standard Overnight</div>
                      <div className={styles.menuPrice}>$48 / night</div>
                    </div>
                    <div className={styles.menuDesc}>Includes a private suite, raised cot, and one full daycare play session per day.</div>
                  </div>

                  <div className={styles.menuItem}>
                    <div className={styles.menuRow}>
                      <div className={styles.menuName}>Extended Stay <span className={styles.menuBadge}>7+ nights</span></div>
                      <div className={styles.menuPrice}>$42 / night</div>
                    </div>
                    <div className={styles.menuDesc}>Discounted nightly rate for longer vacations. Includes all standard amenities.</div>
                  </div>
                  
                  <Link href="/book" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '24px' }}>Book a Stay</Link>
                </div>
              </div>
            </div>
          )}

          {/* Spa & Add-ons Tab */}
          {activeTab === 'spa' && (
            <div className={styles.tabContent}>
              <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '40px' }}>
                <h2 className={styles.storyTitle}>Spa &amp; Specialty Care</h2>
                <p className={styles.storyText}>Elevate your dog&apos;s stay with our tailored add-ons. From a simple bath to specialized socialization programs for puppies.</p>
              </div>

              <div className={styles.spaGrid}>
                <div className={styles.spaItem}>
                  <div className={styles.spaInfo}>
                    <h4>Bath &amp; Basic Groom</h4>
                    <p>Bath, brush-out, nail trim, ear clean</p>
                  </div>
                  <div className={styles.spaPrice}>$35</div>
                </div>

                <div className={styles.spaItem}>
                  <div className={styles.spaInfo}>
                    <h4>Full Groom</h4>
                    <p>Bath + haircut/breed trim (varies by coat)</p>
                  </div>
                  <div className={styles.spaPrice}>$65+</div>
                </div>

                <div className={styles.spaItem}>
                  <div className={styles.spaInfo}>
                    <h4>Puppy Socialization</h4>
                    <p>Specialized group play for pups 4-9 mos</p>
                  </div>
                  <div className={styles.spaPrice}>$28</div>
                </div>

                <div className={styles.spaItem}>
                  <div className={styles.spaInfo}>
                    <h4>1-on-1 Playtime</h4>
                    <p>Extra private fetch or cuddle session</p>
                  </div>
                  <div className={styles.spaPrice}>+$10</div>
                </div>

                <div className={styles.spaItem}>
                  <div className={styles.spaInfo}>
                    <h4>Enrichment Session</h4>
                    <p>Puzzle-toy or snuffle mat stimulation</p>
                  </div>
                  <div className={styles.spaPrice}>+$8</div>
                </div>

                <div className={styles.spaItem}>
                  <div className={styles.spaInfo}>
                    <h4>Shuttle Service</h4>
                    <p>Local Jacksonville pickup/drop-off (each way)</p>
                  </div>
                  <div className={styles.spaPrice}>$15</div>
                </div>
              </div>

              <div className={styles.freeAddons}>
                <strong>Always Free:</strong> Medication administration, special diet accommodations, seasonal splash pool access (with daycare), and bedtime photo updates.
              </div>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}
