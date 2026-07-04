import React from 'react';
import styles from './services.module.css';

export const metadata = {
  title: 'Services & Pricing | Bark & Bunk',
  description: 'Transparent pricing for dog daycare, overnight boarding, and grooming in Jacksonville, FL.',
};

export default function ServicesPage() {
  return (
    <main className={styles.main}>
      {/* Header Section */}
      <section className={`${styles.headerBlock} ${styles.bgCream}`}>
        <svg className={styles.heroShape1} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M42.5,-65.4C55.2,-57.3,66,-44.6,71.2,-30.1C76.4,-15.6,76,0.6,70.9,15.1C65.8,29.6,56,42.5,43.2,52.2C30.4,61.9,15.2,68.4,-0.4,69.1C-16.1,69.7,-32.1,64.4,-44.8,54.5C-57.5,44.5,-66.9,29.9,-70.3,14C-73.8,-1.9,-71.4,-19,-63.1,-32.4C-54.8,-45.8,-40.7,-55.5,-26.6,-62.4C-12.5,-69.3,1.6,-73.4,15.3,-71.5C29.1,-69.6,42.5,-65.4,42.5,-65.4Z" transform="translate(100 100)" />
        </svg>
        <div className="container">
          <h1 className={styles.headerTitle}>Services &amp; Pricing</h1>
          <p className={styles.headerSubtext}>Transparent pricing. No hidden fees. Just real care from people who actually know your dog.</p>
        </div>
      </section>

      {/* Intake & Requirements Box */}
      <section className="container">
        <div className={styles.requirementsBox}>
          <h2 className={styles.reqTitle}>The First Step</h2>
          <p>Every dog must complete a behavioral evaluation before their first daycare or boarding stay. This ensures a safe, balanced pack for everyone.</p>
          <ul className={styles.reqList}>
            <li>
              <span className={styles.reqIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </span>
              Meet &amp; Greet Eval (~30 min): <strong>Free</strong>
            </li>
            <li>
              <span className={styles.reqIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </span>
              Up-to-date Rabies, DHPP, Bordetella
            </li>
            <li>
              <span className={styles.reqIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </span>
              Spayed/Neutered (if over 6 mos)
            </li>
          </ul>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-terracotta)', fontWeight: 'bold' }}>First-time customer? Enjoy 50% off your first full daycare day after passing the meet &amp; greet!</p>
          <button className="btn btn-primary" style={{ marginTop: '16px' }}>Schedule Evaluation</button>
        </div>
      </section>

      {/* Daycare Pricing */}
      <section className={`${styles.pricingSection} ${styles.bgWhite}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Dog Daycare</h2>
          <div className={styles.pricingGrid}>
            <div className={styles.priceCard}>
              <h3 className={styles.priceTitle}>Half Day</h3>
              <div className={styles.priceAmount}>$22<span className={styles.pricePeriod}>/day</span></div>
              <p className={styles.priceDesc}>Up to 5 hours of supervised play and rest periods.</p>
              <button className={`btn btn-secondary ${styles.btnFull}`}>Book Half Day</button>
            </div>
            
            <div className={`${styles.priceCard} ${styles.priceCardFeatured}`}>
              <div className={styles.featuredBadge}>Most Popular</div>
              <h3 className={styles.priceTitle}>Full Day</h3>
              <div className={styles.priceAmount}>$32<span className={styles.pricePeriod}>/day</span></div>
              <p className={styles.priceDesc}>Drop-off 6:30am–7pm. Supervised play groups grouped by size and energy, plus mandatory rest breaks.</p>
              <button className={`btn btn-primary ${styles.btnFull}`}>Book Full Day</button>
            </div>

            <div className={styles.priceCard}>
              <h3 className={styles.priceTitle}>Weekly Pack</h3>
              <div className={styles.priceAmount}>$140<span className={styles.pricePeriod}>/5 days</span></div>
              <p className={styles.priceDesc}>Prepaid bundle of 5 full days. Save $20 overall.</p>
              <button className={`btn btn-secondary ${styles.btnFull}`}>Buy Pack</button>
            </div>

            <div className={styles.priceCard}>
              <h3 className={styles.priceTitle}>Monthly Member</h3>
              <div className={styles.priceAmount}>$480<span className={styles.pricePeriod}>/mo</span></div>
              <p className={styles.priceDesc}>20 days per month. Rolls over up to 5 unused days to the next month.</p>
              <button className={`btn btn-secondary ${styles.btnFull}`}>Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      {/* Boarding Pricing */}
      <section className={`${styles.pricingSection} ${styles.bgCream}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Overnight Boarding</h2>
          <div className={styles.pricingGrid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
            <div className={`${styles.priceCard} ${styles.priceCardFeatured}`}>
              <h3 className={styles.priceTitle}>Standard Overnight</h3>
              <div className={styles.priceAmount}>$48<span className={styles.pricePeriod}>/night</span></div>
              <p className={styles.priceDesc}>Includes a private suite with a raised cot, overnight on-site staff supervision, and one daycare play session per day.</p>
              <button className={`btn btn-primary ${styles.btnFull}`}>Book Boarding</button>
            </div>

            <div className={styles.priceCard}>
              <h3 className={styles.priceTitle}>Extended Stay (7+ nights)</h3>
              <div className={styles.priceAmount}>$42<span className={styles.pricePeriod}>/night</span></div>
              <p className={styles.priceDesc}>Discounted nightly rate for longer vacations. Includes all standard overnight amenities and play sessions.</p>
              <button className={`btn btn-secondary ${styles.btnFull}`}>Book Extended Stay</button>
            </div>
          </div>
        </div>
      </section>

      {/* Specialty Tracks */}
      <section className={`${styles.pricingSection} ${styles.bgWhite}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Specialty Tracks</h2>
          <div className={styles.pricingGrid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
            <div className={styles.priceCard}>
              <h3 className={styles.priceTitle}>Puppy Socialization</h3>
              <div className={styles.priceAmount}>$28<span className={styles.pricePeriod}>/session</span></div>
              <p className={styles.priceDesc}>Small-group play specifically designed for puppies 4–9 months to learn healthy pack behaviors. Vaccine verification required.</p>
            </div>

            <div className={styles.priceCard}>
              <h3 className={styles.priceTitle}>Senior &amp; Gentle Care</h3>
              <div className={styles.priceAmount}>Standard<span className={styles.pricePeriod}> Daycare Rate</span></div>
              <p className={styles.priceDesc}>Lower-impact play, extra rest breaks, and mobility-conscious handling for older dogs or those needing a slower pace.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons & Spa */}
      <section className={styles.addonsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Spa &amp; Add-ons</h2>
          
          <div className={styles.addonGrid}>
            <div className={styles.addonItem}>
              <div className={styles.addonInfo}>
                <h4>Bath &amp; Basic Groom</h4>
                <p>Bath, brush-out, nail trim, ear clean</p>
              </div>
              <div className={styles.addonPrice}>$35</div>
            </div>

            <div className={styles.addonItem}>
              <div className={styles.addonInfo}>
                <h4>Full Groom</h4>
                <p>Bath + haircut/breed trim (varies by coat)</p>
              </div>
              <div className={styles.addonPrice}>$65+</div>
            </div>

            <div className={styles.addonItem}>
              <div className={styles.addonInfo}>
                <h4>1-on-1 Playtime</h4>
                <p>Extra private fetch or cuddle session</p>
              </div>
              <div className={styles.addonPrice}>+$10</div>
            </div>

            <div className={styles.addonItem}>
              <div className={styles.addonInfo}>
                <h4>Enrichment Session</h4>
                <p>Puzzle-toy or snuffle mat mental stimulation</p>
              </div>
              <div className={styles.addonPrice}>+$8</div>
            </div>

            <div className={styles.addonItem}>
              <div className={styles.addonInfo}>
                <h4>Shuttle Service</h4>
                <p>Local Jacksonville pickup/drop-off (each way)</p>
              </div>
              <div className={styles.addonPrice}>$15</div>
            </div>
          </div>

          <p className={styles.freeAddons}>
            <strong>Always Free:</strong> Medication administration, special diet accommodations, seasonal splash pool access (with daycare), and bedtime photo updates.
          </p>
        </div>
      </section>
    </main>
  );
}
