import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './facility.module.css';
import homeStyles from '../home.module.css';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';
import { ShieldCheck, CloudLightning, Sparkles, Stethoscope, Users } from 'lucide-react';

export const metadata = {
  title: "Facility & Safety | Bark & Bunk",
  description: "Explore our custom-built dog boarding facility and our uncompromising safety and cleaning protocols.",
};

export default function FacilityPage() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.headerBlock}>
        <div className="container">
          <ScrollRevealWrapper>
            <h1 className={styles.headerTitle}>A secure space built entirely<br />around how dogs actually behave.</h1>
            <p className={styles.headerSubtext}>
              We didn&apos;t build a kennel. We built a climate-controlled, hospital-grade secure environment designed entirely around how dogs actually play, rest, and behave.
            </p>
          </ScrollRevealWrapper>
        </div>
      </section>

      {/* Visual Tour Section */}
      <section className={styles.sectionBlockAlt} id="space">
        <div className="container">
          <ScrollRevealWrapper>
            <h2 className={styles.sectionTitle}>The Space</h2>
          </ScrollRevealWrapper>

          {/* Tour Item 1 */}
          <ScrollRevealWrapper>
            <div className={styles.tourGrid}>
              <div className={styles.tourImageWrapper}>
                <Image src="/hero_bg.png" alt="Indoor Play Area" fill className={styles.tourImage} />
              </div>
              <div className={styles.tourText}>
                <h3 className={styles.tourHeading}>Climate-Controlled Indoor Parks</h3>
                <p className={styles.tourDesc}>
                  Florida summers are brutal, and afternoon storms are inevitable. Our massive indoor play parks ensure your dog never misses out on playtime due to the weather. Featuring impact-absorbing rubberized flooring to protect joints during heavy play, and industrial HVAC systems that circulate fresh, filtered air continuously.
                </p>
              </div>
            </div>
          </ScrollRevealWrapper>

          {/* Tour Item 2 */}
          <ScrollRevealWrapper>
            <div className={`${styles.tourGrid} ${styles.reverse}`}>
              <div className={styles.tourImageWrapper}>
                <Image src="/boarding_night.png" alt="Outdoor Turf Yards" fill className={styles.tourImage} />
              </div>
              <div className={styles.tourText}>
                <h3 className={styles.tourHeading}>Turfed Outdoor Play Yards</h3>
                <p className={styles.tourDesc}>
                  When the weather is right, dogs rotate into our secure, K9-grass turfed yards. No mud, no mess, and no pests. The yards feature heavy UV-blocking shade sails and seasonal splash pools, separated strictly by dog size and play energy.
                </p>
              </div>
            </div>
          </ScrollRevealWrapper>

          {/* Tour Item 3 */}
          <ScrollRevealWrapper>
            <div className={styles.tourGrid}>
              <div className={styles.tourImageWrapper}>
                <Image src="/hero_bg.png" alt="Private Boarding Suites" fill className={styles.tourImage} />
              </div>
              <div className={styles.tourText}>
                <h3 className={styles.tourHeading}>Private Overnight Suites</h3>
                <p className={styles.tourDesc}>
                  We do not use stacked wire crates. Every boarding guest receives a private, secure suite with a raised cot. Solid walls prevent barrier frustration and ensure a dark, quiet, and deeply restful sleep environment. 
                </p>
              </div>
            </div>
          </ScrollRevealWrapper>
        </div>
      </section>

      {/* Protocols Deep Dive */}
      <section className={styles.sectionBlockDark} id="protocols">
        <div className="container">
          <ScrollRevealWrapper>
            <h2 className={styles.sectionTitleDark}>Behind the Scenes</h2>
          </ScrollRevealWrapper>

          <ScrollRevealWrapper>
            <div className={styles.protocolGrid}>
              
              <div className={styles.protocolCard}>
                <Users className={styles.protocolIcon} size={40} />
                <div className={styles.ratioHighlight}>1:10 Ratio</div>
                <h3 className={styles.protocolHeading}>Strict Staff-to-Dog Cap</h3>
                <p className={styles.protocolDesc}>
                  While standard kennels often push a single employee to watch 20 or 30 dogs, our play groups are strictly capped at a 1:10 ratio. This ensures every dog is closely monitored, body language is read early, and play remains positive.
                </p>
              </div>

              <div className={styles.protocolCard}>
                <ShieldCheck className={styles.protocolIcon} size={40} />
                <div className={styles.ratioHighlight}>Overnight</div>
                <h3 className={styles.protocolHeading}>24/7 On-Site Staff</h3>
                <p className={styles.protocolDesc}>
                  We don&apos;t just rely on cameras when the lights go out. There is always at least one trained staff member physically present in the building overnight. If a dog gets nervous or needs an emergency potty break at 2 AM, someone is there.
                </p>
              </div>

              <div className={styles.protocolCard}>
                <CloudLightning className={styles.protocolIcon} size={40} />
                <div className={styles.ratioHighlight}>Climate-Safe</div>
                <h3 className={styles.protocolHeading}>Florida Weather Protocols</h3>
                <p className={styles.protocolDesc}>
                  Heat safety is not left to staff discretion. When the Jacksonville heat index hits 92°F, or if lightning is detected within 10 miles, all play groups are automatically rotated to our climate-controlled indoor parks. 
                </p>
              </div>

              <div className={styles.protocolCard}>
                <Sparkles className={styles.protocolIcon} size={40} />
                <div className={styles.ratioHighlight}>Vet-Grade</div>
                <h3 className={styles.protocolHeading}>Hospital-Grade Sanitization</h3>
                <p className={styles.protocolDesc}>
                  Play yards and suites are spot-cleaned continuously throughout the day. Every night, the entire facility undergoes a deep sanitization using pet-safe, veterinary-grade disinfectants to eliminate viruses, bacteria, and odors.
                </p>
              </div>

            </div>
          </ScrollRevealWrapper>

          {/* Emergency Vet Box */}
          <ScrollRevealWrapper>
            <div className={styles.emergencyBox} id="emergency">
              <Stethoscope size={48} color="var(--color-terracotta)" style={{ margin: '0 auto 1rem auto' }} />
              <h3>Emergency Preparedness</h3>
              <p>
                Every staff member is certified in Pet CPR and First Aid. We hold a direct partnership with <strong>First Coast Veterinary Emergency</strong> for any after-hours critical care. 
              </p>
              <div className={styles.emergencyPolicy}>
                Our iron-clad policy: Any incident, illness, or injury triggers an immediate phone call to you. You will never find out about an issue via an &quot;end-of-day&quot; report.
              </div>
            </div>
          </ScrollRevealWrapper>
        </div>
      </section>

      {/* Final CTA */}
      <ScrollRevealWrapper className={`${homeStyles.ctaSectionFull} section`}>
        <div className={homeStyles.ctaBackgroundWrapper}>
           <div className={homeStyles.ctaParallaxImage}></div>
           <div className={homeStyles.ctaOverlayFull}></div>
        </div>
        <div className={`container ${homeStyles.ctaContentFull}`}>
           <div className={homeStyles.ctaFloatingCardFull}>
              <h2>Come see for yourself.</h2>
              <p>Schedule your free Meet &amp; Greet to tour the space and get your dog evaluated for play.</p>
              <Link href="/book" className="btn btn-primary">Schedule Meet &amp; Greet</Link>
           </div>
        </div>
      </ScrollRevealWrapper>

    </main>
  );
}
