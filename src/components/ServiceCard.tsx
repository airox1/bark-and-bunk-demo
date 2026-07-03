import React from 'react';
import Image from 'next/image';
import styles from '../app/home.module.css';

interface ServiceCardProps {
  id?: string;
  bgClass: string;
  title: string;
  titleColorClass?: string;
  description: string;
  buttonText: string;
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
          <button className={`btn ${buttonClass}`}>{buttonText}</button>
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
