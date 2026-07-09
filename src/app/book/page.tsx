'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { UserPlus, LogIn, Check, ChevronRight, ChevronLeft, Info } from 'lucide-react';
import styles from './book.module.css';

type FlowType = 'none' | 'new' | 'returning';

export default function BookPage() {
  const [flow, setFlow] = useState<FlowType>('none');
  const [step, setStep] = useState(1);

  // Form State
  const [dogName, setDogName] = useState('');
  const [wantsFutureDates, setWantsFutureDates] = useState(false);

  // -- Helper Components --

  const renderProgressBar = (totalSteps: number) => {
    return (
      <div className={styles.progressBar}>
        <div className={styles.progressTrack}></div>
        <div 
          className={styles.progressFill} 
          style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
        ></div>
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div 
            key={i} 
            className={`${styles.stepDot} ${step === i + 1 ? styles.active : ''} ${step > i + 1 ? styles.completed : ''}`}
          >
            {step > i + 1 ? <Check size={16} /> : i + 1}
          </div>
        ))}
      </div>
    );
  };

  const renderMockCalendar = (onSelect?: () => void) => {
    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const dates = Array.from({ length: 31 }).map((_, i) => i + 1);
    
    return (
      <div className={styles.calendarWrapper}>
        <div className={styles.calendarHeader}>
          <button className={styles.btnBack}><ChevronLeft size={20}/></button>
          <span>August 2026</span>
          <button className={styles.btnBack}><ChevronRight size={20}/></button>
        </div>
        <div className={styles.calendarGrid}>
          {days.map(d => <div key={d} className={styles.dayName}>{d}</div>)}
          {/* Empty slots for start of month */}
          <div></div><div></div><div></div>
          {dates.map(d => (
            <div 
              key={d} 
              className={`${styles.dayCell} ${d < 15 ? styles.disabled : ''} ${d === 18 ? styles.selected : ''}`}
              onClick={() => { if (d >= 15 && onSelect) onSelect(); }}
            >
              {d}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // -- Flows --

  const renderLanding = () => (
    <div className={styles.splitScreen}>
      <button className={styles.splitCard} onClick={() => setFlow('new')}>
        <div className={styles.cardIcon}>
          <UserPlus size={48} />
        </div>
        <h2 className={styles.cardTitle}>I&apos;m a New Client</h2>
        <p className={styles.cardDesc}>Welcome to the pack! Let&apos;s get your dog scheduled for their free 30-minute Meet &amp; Greet evaluation.</p>
      </button>
      
      <button className={styles.splitCard} onClick={() => setFlow('returning')}>
        <div className={styles.cardIcon}>
          <LogIn size={48} style={{ marginLeft: '6px' }} />
        </div>
        <h2 className={styles.cardTitle}>I&apos;m a Returning Client</h2>
        <p className={styles.cardDesc}>Welcome back! Request daycare, luxury boarding, or spa services for your approved dog.</p>
      </button>
    </div>
  );

  const renderNewClientFlow = () => {
    const totalSteps = 5;

    return (
      <div className={styles.wizardContent}>
        {step < 5 && renderProgressBar(totalSteps)}
        
        {step === 1 && (
          <div>
            <h2 className={styles.title}>Let&apos;s get acquainted.</h2>
            <p className={styles.subtitle} style={{ marginBottom: '2rem' }}>We just need a few details about you to start your profile.</p>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>First Name</label>
              <input type="text" className={styles.input} placeholder="Jane" />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Last Name</label>
              <input type="text" className={styles.input} placeholder="Doe" />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Email Address</label>
              <input type="email" className={styles.input} placeholder="jane@example.com" />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Phone Number</label>
              <input type="tel" className={styles.input} placeholder="(555) 000-0000" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className={styles.title}>Tell us about your dog!</h2>
            <p className={styles.subtitle} style={{ marginBottom: '2rem' }}>Every dog gets VIP treatment here.</p>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Dog&apos;s Name</label>
              <input 
                type="text" 
                className={styles.input} 
                placeholder="Max" 
                value={dogName}
                onChange={(e) => setDogName(e.target.value)}
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Breed (or best guess)</label>
              <input type="text" className={styles.input} placeholder="Golden Retriever" />
            </div>
            <div className={styles.formGroup} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
              <input type="checkbox" id="spayed" style={{ width: '20px', height: '20px' }} />
              <label htmlFor="spayed" style={{ fontWeight: '600', color: 'var(--color-navy)' }}>
                {dogName || 'My dog'} is spayed/neutered.
              </label>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginLeft: '2.5rem' }}>Required if over 6 months old.</p>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className={styles.title}>Schedule Meet &amp; Greet</h2>
            <p className={styles.subtitle} style={{ marginBottom: '2rem' }}>
              We can&apos;t wait to meet {dogName || 'your dog'}! Select a date and a 30-minute time block for your free behavioral evaluation.
            </p>
            
            {renderMockCalendar()}

            <div className={styles.formGroup}>
              <label className={styles.label}>Select a 30-minute block</label>
              <select className={styles.input}>
                <option>Select a time...</option>
                <option>9:00 AM - 9:30 AM</option>
                <option>9:30 AM - 10:00 AM</option>
                <option>10:00 AM - 10:30 AM</option>
                <option>2:00 PM - 2:30 PM</option>
                <option>3:00 PM - 3:30 PM</option>
              </select>
            </div>
            
            <div style={{ backgroundColor: 'rgba(212, 163, 115, 0.1)', padding: '1rem', borderRadius: '8px', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <Info color="var(--color-terracotta)" />
              <p style={{ fontSize: '0.9rem', color: 'var(--color-navy)' }}>Please bring physical proof of up-to-date Rabies, DHPP, and Bordetella vaccines to this evaluation.</p>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className={styles.title}>Request Future Dates?</h2>
            <p className={styles.subtitle} style={{ marginBottom: '2rem' }}>
              Would you like to proactively request dates for Daycare or Boarding? If {dogName || 'your dog'} passes the evaluation, your spot will already be secured!
            </p>

            <div className={styles.serviceGrid}>
              <button 
                className={`${styles.serviceCard} ${!wantsFutureDates ? styles.selected : ''}`}
                onClick={() => setWantsFutureDates(false)}
              >
                <div className={styles.serviceName}>No thanks</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Just the Meet &amp; Greet</div>
              </button>
              <button 
                className={`${styles.serviceCard} ${wantsFutureDates ? styles.selected : ''}`}
                onClick={() => setWantsFutureDates(true)}
              >
                <div className={styles.serviceName}>Yes, request dates</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Secure a future stay</div>
              </button>
            </div>

            {wantsFutureDates && (
              <div style={{ animation: 'fadeIn 0.3s ease' }}>
                <h3 style={{ marginBottom: '1rem', color: 'var(--color-navy)' }}>Select Future Dates</h3>
                {renderMockCalendar()}
              </div>
            )}
          </div>
        )}

        {step === 5 && (
          <div className={styles.successState}>
            <div className={styles.successIcon}><Check size={40} /></div>
            <h2 className={styles.successTitle}>You&apos;re all set!</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              We&apos;ve booked your Meet &amp; Greet evaluation. Check your email for a confirmation and a list of what to bring.
            </p>
            <Link href="/" className="btn btn-primary">Return Home</Link>
          </div>
        )}

        {step < 5 && (
          <div className={styles.footer}>
            <button 
              className={styles.btnBack} 
              onClick={() => step === 1 ? setFlow('none') : setStep(step - 1)}
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            <button className="btn btn-primary" onClick={() => setStep(step + 1)}>
              {step === 4 ? 'Confirm Booking' : 'Next Step'}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderReturningClientFlow = () => {
    const totalSteps = 3;

    return (
      <div className={styles.wizardContent}>
        {step < 3 && renderProgressBar(totalSteps)}
        
        {step === 1 && (
          <div>
            <h2 className={styles.title}>What does your dog need?</h2>
            <p className={styles.subtitle} style={{ marginBottom: '2rem' }}>Select the service you&apos;d like to book.</p>
            
            <div className={styles.serviceGrid}>
              <div className={`${styles.serviceCard} ${styles.selected}`}>
                <div className={styles.serviceIcon}>🎾</div>
                <div className={styles.serviceName}>Daycare</div>
              </div>
              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>🌙</div>
                <div className={styles.serviceName}>Luxury Boarding</div>
              </div>
              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>🛁</div>
                <div className={styles.serviceName}>Spa &amp; Grooming</div>
              </div>
            </div>
            
            <div className={styles.formGroup} style={{ marginTop: '2rem' }}>
              <label className={styles.label}>Which dog is this for?</label>
              <select className={styles.input}>
                <option>Buddy (Golden Retriever)</option>
                <option>Luna (French Bulldog)</option>
              </select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className={styles.title}>Select your dates</h2>
            <p className={styles.subtitle} style={{ marginBottom: '2rem' }}>Pick the days you&apos;d like to drop off and pick up.</p>
            
            {renderMockCalendar()}
            
            <div className={styles.formGroup} style={{ marginTop: '1rem' }}>
              <label className={styles.label}>Any special instructions?</label>
              <textarea className={styles.input} rows={3} placeholder="Needs lunch at noon..."></textarea>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className={styles.successState}>
            <div className={styles.successIcon}><Check size={40} /></div>
            <h2 className={styles.successTitle}>Request Sent!</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Our team is reviewing your requested dates. You&apos;ll receive a confirmation email shortly.
            </p>
            <Link href="/" className="btn btn-primary">Return Home</Link>
          </div>
        )}

        {step < 3 && (
          <div className={styles.footer}>
            <button 
              className={styles.btnBack} 
              onClick={() => step === 1 ? setFlow('none') : setStep(step - 1)}
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            <button className="btn btn-primary" onClick={() => setStep(step + 1)}>
              {step === 2 ? 'Submit Request' : 'Next'}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <main className={styles.main}>
      <div className="container">
        <div className={styles.bookingContainer}>
          
          {/* Header Area */}
          {flow !== 'none' && (
            <div className={styles.header}>
              <h1 style={{ fontSize: '1.5rem', margin: 0 }}>
                {flow === 'new' ? 'New Client Booking' : 'Returning Client Request'}
              </h1>
            </div>
          )}

          {/* Dynamic Content */}
          {flow === 'none' && renderLanding()}
          {flow === 'new' && renderNewClientFlow()}
          {flow === 'returning' && renderReturningClientFlow()}

        </div>
      </div>
    </main>
  );
}
