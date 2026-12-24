import React, { useState, useEffect } from 'react';
import './scrollup.css';

const ScrollUp = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 560) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    document.querySelector('.masthead .signature')?.focus({preventScroll:true});
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  };

  return (
    <button
      tabIndex={showScroll?0:-1} aria-label="Back to top" className={`scrollup ${showScroll ? 'show-scroll' : ''}`}
      onClick={scrollToTop}
    >
      ↑
    </button>
  );
};

export default ScrollUp;
