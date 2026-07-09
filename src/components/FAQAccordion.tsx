'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from '../app/faq/faq.module.css';

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.accordionContainer}>
      {faqs.map((faq, index) => (
        <div key={index} className={styles.accordionItem}>
          <button 
            className={`${styles.accordionHeader} ${openIndex === index ? styles.active : ''}`}
            onClick={() => toggleOpen(index)}
            aria-expanded={openIndex === index}
          >
            {faq.question}
            <ChevronDown 
              className={`${styles.accordionIcon} ${openIndex === index ? styles.open : ''}`} 
              size={24} 
            />
          </button>
          <div 
            className={`${styles.accordionContent} ${openIndex === index ? styles.open : ''}`}
          >
            <p className={styles.accordionText}>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
