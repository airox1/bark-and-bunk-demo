import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../app/home.module.css';

interface ServiceCardProps {
  id?: string;
  bgClass: string;
  title: string;
  titleColorClass?: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  buttonClass?: string;
  imageSrc: string;
  imageAlt: string;
  isReversed?: boolean;
}

export default function ServiceCard({
  id,
  bgClass,
  title,
  titleColorClass = '',
  description,
  buttonText,
  buttonHref,
  buttonClass = 'btn-secondary',
  imageSrc,
  imageAlt,
  isReversed = false,
}: ServiceCardProps) {
  return (
    <div id={id} className={`${styles.serviceBlock} ${bgClass}`}>
      <div className={`container ${styles.serviceGrid} ${isReversed ? styles.reverse : ''}`}>
        <div className={styles.serviceText}>
          <h2 className={`${styles.serviceTitle} ${titleColorClass}`}>{title}</h2>
          <p>{description}</p>
          <Link href={buttonHref} className={`btn ${buttonClass}`}>{buttonText}</Link>
        </div>
        <div className={styles.serviceImageWrapper}>
          <Image 
            src={imageSrc} 
            alt={imageAlt} 
            width={800} 
            height={600} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
            priority={false}
          />
        </div>
      </div>
    </div>
  );
}
