import React from 'react';
import styles from './logo.module.scss';

interface LogoProps {
  theme?: 'dark' | 'light';
  size?: 'md' | 'sm';
}

// Brand mark: an open book with a graduation cap rising out of it,
// set in a rounded green badge. Drawn inline so it stays crisp and themable.
export const LogoMark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="ochBadge" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#14B87A" />
        <stop offset="1" stopColor="#0B5D43" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="46" height="46" rx="13" fill="url(#ochBadge)" />
    {/* open book */}
    <path d="M9 30.5c5-2.2 10-2.2 15 1 5-3.2 10-3.2 15-1V37c-5-2.2-10-2.2-15 1-5-3.2-10-3.2-15-1z" fill="#fff" />
    <path d="M24 31.5V38" stroke="#0B5D43" strokeWidth="1.4" strokeLinecap="round" />
    {/* graduation cap */}
    <path d="M24 9 39 15.5 24 22 9 15.5z" fill="#DDF7EA" />
    <path d="M15.5 18.6v5.2c0 1.9 3.8 3.7 8.5 3.7s8.5-1.8 8.5-3.7v-5.2L24 22.3z" fill="#fff" />
    <path d="M37 16.4v6.4" stroke="#DDF7EA" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="37" cy="23.6" r="1.7" fill="#FFC107" />
  </svg>
);

const Logo: React.FC<LogoProps> = ({ theme = 'dark', size = 'md' }) => (
  <span className={`${styles.logo} ${styles[theme]} ${styles[size]}`} role="img" aria-label="Online Course Helper">
    <LogoMark className={styles.mark} />
    <span className={styles.text} aria-hidden="true">
      <span className={styles.name}>
        OnlineCourse<span className={styles.accent}>Helper</span>
      </span>
      <span className={styles.tagline}>Your Success, Our Priority</span>
    </span>
  </span>
);

export default Logo;
