import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '70vh',
      textAlign: 'center',
      padding: 'var(--space-12) var(--space-4)',
      backgroundColor: 'var(--color-cream)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative organic background shapes */}
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        borderRadius: 'var(--radius-organic-2)',
        backgroundColor: 'var(--color-terracotta)',
        opacity: 0.04,
        zIndex: 0,
        top: '10%',
        left: '5%',
      }} />
      <div style={{
        position: 'absolute',
        width: '250px',
        height: '250px',
        borderRadius: 'var(--radius-organic-1)',
        backgroundColor: 'var(--color-forest)',
        opacity: 0.04,
        zIndex: 0,
        bottom: '10%',
        right: '5%',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px' }}>
        {/* Dog emoji wrapper */}
        <div style={{ 
          fontSize: '4.5rem', 
          marginBottom: 'var(--space-6)',
          display: 'inline-block',
        }}>
          🐶
        </div>

        <h1 style={{
          fontSize: 'var(--text-3xl)',
          fontWeight: 800,
          color: 'var(--color-navy)',
          marginBottom: 'var(--space-4)',
          letterSpacing: '-0.02em',
          lineHeight: '1.2'
        }}>
          Lost Your Leash?
        </h1>

        <p style={{
          fontSize: 'var(--text-base)',
          color: 'var(--text-secondary)',
          marginBottom: 'var(--space-8)',
          lineHeight: 1.6
        }}>
          Oops! It looks like you followed a scent that isn&apos;t here. The page you are looking for might have been moved, renamed, or went for a walk.
        </p>

        <div style={{ 
          display: 'flex', 
          gap: 'var(--space-4)', 
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link href="/" className="btn btn-primary">
            Back to Home Base
          </Link>
          <Link href="/services" className="btn btn-secondary">
            Our Services
          </Link>
        </div>
      </div>
    </main>
  );
}
