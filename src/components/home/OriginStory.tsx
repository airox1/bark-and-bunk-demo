import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/home.module.css';

export default function OriginStory() {
  return (
    <div className="container">
      <div className={styles.originContent}>
        <div className={styles.originSignatureShape}>
          <Image src="/origin_candid.png" alt="Founders with their dogs" width={600} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
        <div className={styles.originText}>
          <h2>Built because we couldn&apos;t find it.</h2>
          <p>We started Bark &amp; Bunk because we were exhausted by the standard model: overcrowded rooms, zero structure, and returning home with an overstimulated, stressed dog. We wanted a place that prioritized a dog&apos;s psychological well-being as much as their physical safety.</p>
          <p>So, we built it. A facility engineered for balance, run by people who understand canine behavior, not just supervision.</p>
          <Link href="/book" className="btn btn-primary" style={{marginTop: 'var(--space-6)'}}>Schedule Meet &amp; Greet</Link>
        </div>
      </div>
    </div>
  );
}
