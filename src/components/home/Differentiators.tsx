import React from 'react';
import styles from '@/app/home.module.css';

export default function Differentiators() {
  return (
    <div className="container">
      <div className={styles.diffHeader}>
        <h2>Where good boys stay good boys.</h2>
        <p style={{color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto'}}>We don&apos;t just watch your dog; we actively manage their state of mind.</p>
      </div>
      <div className={styles.diffGrid}>
        <div className={styles.diffCard}>
          <div className={styles.diffIcon} role="img" aria-label="Brain">🧠</div>
          <h3>Structured Play</h3>
          <p>Mandatory nap times and curated playgroups prevent the behavioral fallout of overstimulation.</p>
        </div>
        <div className={styles.diffCard}>
          <div className={styles.diffIcon} role="img" aria-label="Crescent Moon">🌙</div>
          <h3>24/7 Staffing</h3>
          <p>Real humans are in the building all night. In emergencies, we don&apos;t rely on motion cameras; we are already there.</p>
        </div>
        <div className={styles.diffCard}>
          <div className={styles.diffIcon} role="img" aria-label="Soap">🧼</div>
          <h3>Hospital-Grade Clean</h3>
          <p>Advanced HVAC filtration and veterinary-standard sanitization protocols keep the air and floors immaculate.</p>
        </div>
      </div>
    </div>
  );
}
