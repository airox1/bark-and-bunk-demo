import React from 'react';
import Link from 'next/link';
import styles from './home.module.css';

// Components
import ServiceCard from '../components/ServiceCard';
import ScrollRevealWrapper from '../components/ScrollRevealWrapper';
import Hero from '../components/home/Hero';
import OriginStory from '../components/home/OriginStory';
import Differentiators from '../components/home/Differentiators';
import Testimonials from '../components/home/Testimonials';

export default function Home() {
  return (
    <main>
      <section className={styles.servicesMenu}>
        
        <ScrollRevealWrapper className={`${styles.heroBlock} ${styles.bgCream}`}>
          <Hero />
        </ScrollRevealWrapper>

        <ScrollRevealWrapper id="services">
          <ServiceCard 
            bgClass={styles.bgNavy}
            title="Never Empty, Never Alone."
            titleColorClass={styles.textCream}
            description="We are not a building with cameras where dogs are left alone at night. Our facility is staffed 24/7. Private suites, raised cots, and someone always on-site. Real peace of mind."
            buttonText="View Boarding Suites"
            buttonHref="/services#boarding"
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
            buttonHref="/services#spa"
            buttonClass="btn-secondary-light"
            imageSrc="/grooming_bath.png"
            imageAlt="Dog getting a gentle bath from a groomer"
          />
        </ScrollRevealWrapper>
      </section>

      {/* The Origin Story */}
      <ScrollRevealWrapper id="facility" className={`${styles.origin} section`}>
        <OriginStory />
      </ScrollRevealWrapper>

      {/* Differentiators */}
      <ScrollRevealWrapper className={`${styles.differentiators} section`}>
        <Differentiators />
      </ScrollRevealWrapper>

      {/* Testimonials */}
      <ScrollRevealWrapper id="reviews" className={`${styles.testimonials} section`}>
        <Testimonials />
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
              <Link href="/book" className="btn btn-primary">Schedule Evaluation</Link>
            </div>
        </div>
      </ScrollRevealWrapper>
    </main>
  );
}
