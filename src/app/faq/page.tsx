import React from 'react';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';
import FAQAccordion from '@/components/FAQAccordion';
import Link from 'next/link';
import styles from './faq.module.css';

export const metadata = {
  title: 'Policies & FAQ | Bark & Bunk',
  description: 'Everything you need to know before your dog\'s first stay at Bark & Bunk. View our intake requirements, vaccination policies, and frequently asked questions.',
};

export default function FAQPage() {
  const faqs = [
    {
      question: 'Is my dog too old or too young for daycare?',
      answer: 'Puppies are welcome starting at 4 months of age, provided they have completed their initial rounds of required vaccinations. There is no upper age limit as long as your dog is healthy and mobile. For our senior guests, we offer a Gentle Care Track with lower-impact play, extra rest breaks, and mobility-conscious handling.'
    },
    {
      question: 'What if my dog doesn\'t do well in large groups?',
      answer: 'Not every dog loves a crowded party, and that is perfectly fine. We evaluate dogs individually. If your dog is easily overwhelmed or prefers smaller groups, we have private and solo play options available. We tailor the experience to what makes your dog most comfortable.'
    },
    {
      question: 'Can I bring my own food for overnight boarding?',
      answer: 'Yes, and we highly encourage it! Keeping your dog on their regular diet helps prevent upset stomachs and keeps them comfortable. Please bring food portioned out per meal. If you prefer, we also offer high-quality house food.'
    },
    {
      question: 'What if my dog needs medication?',
      answer: 'Our trained staff can administer most oral and topical medications at no extra charge. Every dose is strictly logged. Please ensure all medications are in their original veterinary packaging with clear instructions.'
    },
    {
      question: 'Do you take cats or other pets?',
      answer: 'No. To ensure the safest, most consistent environment focused entirely on canine behavior, we strictly accommodate dogs only.'
    },
    {
      question: 'What happens if it storms during outdoor play?',
      answer: 'We don\'t leave weather safety to chance. If the Jacksonville heat index rises above 92°F or if lightning is detected within 10 miles, all play groups are automatically and immediately rotated into our climate-controlled indoor parks.'
    },
    {
      question: 'How do you handle dogs that don\'t know each other?',
      answer: 'We never throw a new dog straight into a massive group. Every dog completes a temperament evaluation and is introduced to the pack gradually, one dog at a time, under close supervision to ensure safe and positive socialization.'
    },
    {
      question: 'Is someone actually there overnight?',
      answer: 'Yes. We don\'t just turn off the lights and turn on the cameras. There is always at least one trained staff member physically present in the building overnight to monitor the dogs, handle late-night potty breaks, and respond immediately to any emergencies.'
    }
  ];

  return (
    <main>
      {/* Header */}
      <section className={styles.headerBlock}>
        <div className="container">
          <ScrollRevealWrapper>
            <h1 className={styles.headerTitle}>Policies &amp; FAQ</h1>
            <p className={styles.headerSubtitle}>
              Everything you need to know to get started. No hidden fees, no fine print. Just clear, transparent guidelines to keep every dog safe.
            </p>
          </ScrollRevealWrapper>
        </div>
      </section>

      {/* Intake Policies (Timeline) */}
      <section className={styles.timelineSection} id="intake">
        <div className="container">
          <ScrollRevealWrapper>
            <h2 className={styles.sectionTitle}>Before Your First Visit</h2>
          </ScrollRevealWrapper>

          <div className={styles.timelineGrid}>
            
            <ScrollRevealWrapper>
              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>1</div>
                <div className={styles.timelineContent}>
                  <h3>Vaccination Requirements</h3>
                  <p>For the safety of our entire pack, we require proof of current vaccinations from a licensed veterinarian before your dog can enter the facility. We verify these records prior to your first visit.</p>
                  <ul>
                    <li><strong>Rabies</strong> (1 or 3-year)</li>
                    <li><strong>DHPP / DAPP</strong> (Distemper &amp; Parvo combo)</li>
                    <li><strong>Bordetella</strong> (Kennel Cough, required every 6-12 months)</li>
                  </ul>
                </div>
              </div>
            </ScrollRevealWrapper>

            <ScrollRevealWrapper>
              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>2</div>
                <div className={styles.timelineContent}>
                  <h3>Spay &amp; Neuter Policy</h3>
                  <p>To maintain a safe, hormone-neutral play environment and reduce the risk of dominance-related conflicts, all dogs over 6 months of age must be spayed or neutered to participate in group daycare or boarding.</p>
                </div>
              </div>
            </ScrollRevealWrapper>

            <ScrollRevealWrapper>
              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>3</div>
                <div className={styles.timelineContent}>
                  <h3>The Temperament Evaluation</h3>
                  <p>Every new guest must complete a free, 30-minute Meet &amp; Greet before their first booking. This isn&apos;t a test they can &quot;fail&quot;&mdash;it&apos;s a careful evaluation to understand their play style, confidence level, and triggers so we can place them in the perfect group.</p>
                </div>
              </div>
            </ScrollRevealWrapper>

            <ScrollRevealWrapper>
              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>4</div>
                <div className={styles.timelineContent}>
                  <h3>Breed &amp; Size Policy</h3>
                  <p><strong>We have absolutely no breed restrictions.</strong> A dog&apos;s placement is based entirely on their size, energy level, and temperament during their evaluation, never their breed on paper. We judge behavior, not stereotypes.</p>
                </div>
              </div>
            </ScrollRevealWrapper>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection} id="faq">
        <div className="container">
          <ScrollRevealWrapper>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          </ScrollRevealWrapper>
          
          <ScrollRevealWrapper>
            <FAQAccordion faqs={faqs} />
          </ScrollRevealWrapper>
        </div>
      </section>

      {/* Shared CTA from Homepage */}
      <section style={{ backgroundColor: 'var(--color-white)', paddingBottom: 'var(--space-16)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <ScrollRevealWrapper>
            <h2>Still Have Questions?</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto' }}>We&apos;re here to help. Give us a call to chat about your dog&apos;s specific needs, or schedule your free Meet &amp; Greet to see the facility for yourself.</p>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:5551234567" className="btn btn-secondary">
                (555) 123-4567
              </a>
              <Link href="/book" className="btn btn-primary">
                Book Meet &amp; Greet
              </Link>
            </div>
          </ScrollRevealWrapper>
        </div>
      </section>
    </main>
  );
}
