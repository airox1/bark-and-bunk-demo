import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/app/home.module.css';

export default function Hero() {
  return (
    <>
      <svg className={styles.heroShape1} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M42.5,-65.4C55.2,-57.3,66,-44.6,71.2,-30.1C76.4,-15.6,76,0.6,70.9,15.1C65.8,29.6,56,42.5,43.2,52.2C30.4,61.9,15.2,68.4,-0.4,69.1C-16.1,69.7,-32.1,64.4,-44.8,54.5C-57.5,44.5,-66.9,29.9,-70.3,14C-73.8,-1.9,-71.4,-19,-63.1,-32.4C-54.8,-45.8,-40.7,-55.5,-26.6,-62.4C-12.5,-69.3,1.6,-73.4,15.3,-71.5C29.1,-69.6,42.5,-65.4,42.5,-65.4Z" transform="translate(100 100)" />
      </svg>
      <svg className={styles.heroShape2} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M38.5,-63.3C52.7,-57.1,68.9,-49.6,77.5,-36.8C86.1,-24,87.1,-5.9,81.4,9.6C75.8,25.2,63.4,38.1,50.7,48.2C38,58.3,25,65.6,9.8,72C-5.5,78.4,-23,83.9,-37,78.2C-51.1,72.5,-61.7,55.6,-70.7,39.3C-79.6,23,-86.8,7.3,-84.9,-7.4C-82.9,-22,-71.7,-35.5,-59.5,-45.5C-47.2,-55.4,-34,-61.8,-21.2,-67.2C-8.4,-72.6,3.9,-77.1,17.4,-75C30.9,-72.8,45.7,-64,38.5,-63.3Z" transform="translate(100 100)" />
      </svg>
      
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>A Second Home<br/>For Your Dog</h1>
          <p className={styles.heroSubtext}>Jacksonville&apos;s highest standard for boarding and daycare. Impeccably clean, expertly staffed 24/7, and designed from the ground up to protect your dog&apos;s physical and psychological well-being.</p>
          <Link href="/book" className="btn btn-primary">Book Daycare Eval</Link>
        </div>
        <div className={styles.serviceImageWrapper}>
          <Image src="/daycare_play.png" alt="Dogs playing on green turf" width={800} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} priority />
        </div>
      </div>
    </>
  );
}
