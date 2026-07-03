import React from 'react';
import Image from 'next/image';
import styles from './home.module.css';

// Components
import Navbar from '../components/Navbar';
import Footer from '@/components/Footer';
import ParallaxBackground from '@/components/ParallaxBackground';
import ServiceCard from '../components/ServiceCard';
import ScrollRevealWrapper from '../components/ScrollRevealWrapper';

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className={styles.servicesMenu}>
          
          <ScrollRevealWrapper className={`${styles.heroBlock} ${styles.bgCream}`}>
            <svg className={styles.heroShape1} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path d="M42.5,-65.4C55.2,-57.3,66,-44.6,71.2,-30.1C76.4,-15.6,76,0.6,70.9,15.1C65.8,29.6,56,42.5,43.2,52.2C30.4,61.9,15.2,68.4,-0.4,69.1C-16.1,69.7,-32.1,64.4,-44.8,54.5C-57.5,44.5,-66.9,29.9,-70.3,14C-73.8,-1.9,-71.4,-19,-63.1,-32.4C-54.8,-45.8,-40.7,-55.5,-26.6,-62.4C-12.5,-69.3,1.6,-73.4,15.3,-71.5C29.1,-69.6,42.5,-65.4,42.5,-65.4Z" transform="translate(100 100)" />
            </svg>
            <svg className={styles.heroShape2} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path d="M38.5,-63.3C52.7,-57.1,68.9,-49.6,77.5,-36.8C86.1,-24,87.1,-5.9,81.4,9.6C75.8,25.2,63.4,38.1,50.7,48.2C38,58.3,25,65.6,9.8,72C-5.5,78.4,-23,83.9,-37,78.2C-51.1,72.5,-61.7,55.6,-70.7,39.3C-79.6,23,-86.8,7.3,-84.9,-7.4C-82.9,-22,-71.7,-35.5,-59.5,-45.5C-47.2,-55.4,-34,-61.8,-21.2,-67.2C-8.4,-72.6,3.9,-77.1,17.4,-75C30.9,-72.8,45.7,-64,38.5,-63.3Z" transform="translate(100 100)" />
            </svg>
            
            <div className={`container ${styles.heroGrid}`}>
              <div className={styles.heroText}>
                <h1 className={styles.heroTitle}>A Second Home<br/>For Your Dog</h1>
                <p className={styles.heroSubtext}>Jacksonville&apos;s highest standard for boarding and daycare. Impeccably clean, expertly staffed 24/7, and designed from the ground up to protect your dog&apos;s physical and psychological well-being.</p>
                <button className="btn btn-primary" style={{alignSelf: 'flex-start'}}>Book Daycare Eval</button>
              </div>
              <div className={styles.serviceImageWrapper}>
                <Image src="/daycare_play.png" alt="Dogs playing on green turf" width={800} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} priority />
              </div>
            </div>
          </ScrollRevealWrapper>

          <ScrollRevealWrapper id="services">
            <ServiceCard 
              bgClass={styles.bgNavy}
              title="Never Empty, Never Alone."
              titleColorClass={styles.textCream}
              description="We are not a building with cameras where dogs are left alone at night. Our facility is staffed 24/7. Private suites, raised cots, and someone always on-site. Real peace of mind."
              buttonText="View Boarding Suites"
              buttonClass="btn-secondary-light"
              imageSrc="/boarding_night.png"
              imageAlt="Staff member checking on dog in boarding suite at night"
              isReversed={true}
            />
          </ScrollRevealWrapper>

          <ScrollRevealWrapper>
            <ServiceCard 
              bgClass={styles.bgForest}
              title="Groomed, Not Rushed."
              titleColorClass={styles.textCream}
              description="From basic baths and brush-outs after a hard day of play, to full breed-specific cuts. Add a groom to their daycare or boarding stay so they come home fresh."
              buttonText="See Grooming Menu"
              buttonClass="btn-secondary-light"
              imageSrc="/grooming_bath.png"
              imageAlt="Dog getting a gentle bath from a groomer"
            />
          </ScrollRevealWrapper>
        </section>

        {/* The Origin Story */}
        <ScrollRevealWrapper id="facility" className={`${styles.origin} section`}>
          <div className="container">
            <div className={styles.originContent}>
              <div className={styles.originSignatureShape}>
                <Image src="/origin_candid.png" alt="Founders with their dogs" width={600} height={600} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <div className={styles.originText}>
                <h2>Built because we couldn&apos;t find it.</h2>
                <p>We started Bark &amp; Bunk because we were exhausted by the standard model: overcrowded rooms, zero structure, and returning home with an overstimulated, stressed dog. We wanted a place that prioritized a dog&apos;s psychological well-being as much as their physical safety.</p>
                <p>So, we built it. A facility engineered for balance, run by people who understand canine behavior, not just supervision.</p>
                <button className="btn btn-primary" style={{marginTop: 'var(--space-6)'}}>Meet Our Team</button>
              </div>
            </div>
          </div>
        </ScrollRevealWrapper>

        {/* Differentiators */}
        <ScrollRevealWrapper className={`${styles.differentiators} section`}>
          <div className="container">
            <div className={styles.diffHeader}>
              <h2>Where good boys stay good boys.</h2>
              <p style={{color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto'}}>We don&apos;t just watch your dog; we actively manage their state of mind.</p>
            </div>
            <div className={styles.diffGrid}>
              <div className={styles.diffCard}>
                <div className={styles.diffIcon}>🧠</div>
                <h3>Structured Play</h3>
                <p>Mandatory nap times and curated playgroups prevent the behavioral fallout of overstimulation.</p>
              </div>
              <div className={styles.diffCard}>
                <div className={styles.diffIcon}>🌙</div>
                <h3>24/7 Staffing</h3>
                <p>Real humans are in the building all night. In emergencies, we don&apos;t rely on motion cameras; we are already there.</p>
              </div>
              <div className={styles.diffCard}>
                <div className={styles.diffIcon}>🧼</div>
                <h3>Hospital-Grade Clean</h3>
                <p>Advanced HVAC filtration and veterinary-standard sanitization protocols keep the air and floors immaculate.</p>
              </div>
            </div>
          </div>
        </ScrollRevealWrapper>

        {/* Testimonials */}
        <ScrollRevealWrapper id="reviews" className={`${styles.testimonials} section`}>
          <div className="container">
             <div className={styles.testHeaderContainer}>
                <h2 className={styles.testHeader}>Don&apos;t just take our word for it.</h2>
                <a href="#" className={styles.googleReviewBtn} aria-label="Read Google Reviews">
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                   <span>5.0 on Google</span>
                </a>
             </div>
             
             <div className={styles.testGrid}>
                <div className={styles.reviewCard}>
                   <svg className={styles.quoteIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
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
                   <svg className={styles.quoteIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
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
                   <svg className={styles.quoteIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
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
        </ScrollRevealWrapper>
        
        {/* CTA Section - Full Bleed Background */}
        <ScrollRevealWrapper className={`${styles.ctaSectionFull} section`}>
          <div className={styles.ctaBackgroundWrapper}>
             <div className={styles.ctaParallaxImage}></div>
             <div className={styles.ctaOverlayFull}></div>
          </div>
          <div className={`container ${styles.ctaContentFull}`}>
             <div className={styles.ctaFloatingCardFull}>
                <h2>Ready for their first day?</h2>
                <p>Every dog must complete a behavioral evaluation before their first daycare or boarding stay to ensure a safe, balanced pack.</p>
                <button className="btn btn-primary">Schedule Evaluation</button>
             </div>
          </div>
        </ScrollRevealWrapper>
      </main>

      <Footer />
    </>
  );
}
