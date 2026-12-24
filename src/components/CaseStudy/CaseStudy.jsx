import React from 'react';
import './caseStudy.css';

const CaseStudy = () => {
  return (
    <div className="case-study" id="nmg-case-study">
      <div className="case-study__container container">
        <div className="case-study__metrics grid" aria-label="Case study outcomes">
          <div><strong>80+</strong><span>sites migrated and redesigned</span></div>
          <div><strong>10-60</strong><span>pages per client website</span></div>
          <div><strong>30%</strong><span>average Lighthouse improvement</span></div>
        </div>

      </div>
    </div>
  );
};

export default CaseStudy;
