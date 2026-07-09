import React from 'react';
import Image from 'next/image';
import styles from '@/app/home.module.css';

export default function Testimonials() {
  return (
    <div className="container">
      <div className={styles.testHeaderContainer}>
        <h2 className={styles.testHeader}>Don&apos;t just take our word for it.</h2>
        <a href="#reviews" className={styles.googleReviewBtn} aria-label="Read Google Reviews">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <span>5.0 on Google</span>
        </a>
      </div>
      
      <div className={styles.testGrid}>
        <div className={styles.reviewCard}>
          <svg className={styles.quoteIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
          <div className={styles.reviewHeader}>
            <div className={styles.reviewerPhoto}>
              <Image src="/test_sarah.png" alt="Sarah M." width={50} height={50} style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.reviewerInfo}>
              <span className={styles.reviewAuthor}>Sarah M.</span>
              <div className={styles.stars}>★★★★★</div>
            </div>
          </div>
          <p className={styles.reviewText}>&quot;The only place I will ever leave my golden retriever. He used to come back from other daycares exhausted and anxious. Here, he comes back happy and balanced. The 24/7 staffing gives me total peace of mind when traveling.&quot;</p>
        </div>
        
        <div className={styles.reviewCard}>
          <svg className={styles.quoteIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
          <div className={styles.reviewHeader}>
            <div className={styles.reviewerPhoto}>
              <Image src="/test_david.png" alt="David R." width={50} height={50} style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.reviewerInfo}>
              <span className={styles.reviewAuthor}>David R.</span>
              <div className={styles.stars}>★★★★★</div>
            </div>
          </div>
          <p className={styles.reviewText}>&quot;Immaculately clean. It doesn&apos;t smell like a kennel at all. The staff clearly understands dog behavior and they group the dogs so intelligently. My German Shepherd practically drags me through the front door.&quot;</p>
        </div>

        <div className={styles.reviewCard}>
          <svg className={styles.quoteIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
          <div className={styles.reviewHeader}>
            <div className={styles.reviewerPhoto}>
              <Image src="/test_mark.png" alt="Elena T." width={50} height={50} style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.reviewerInfo}>
              <span className={styles.reviewAuthor}>Elena T.</span>
              <div className={styles.stars}>★★★★★</div>
            </div>
          </div>
          <p className={styles.reviewText}>&quot;The grooming is top tier. They don&apos;t rush the dogs through an assembly line. My doodle used to be terrified of the groomer, but their gentle approach completely changed his association.&quot;</p>
        </div>
      </div>
    </div>
  );
}
