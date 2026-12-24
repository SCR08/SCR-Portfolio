import React, { useState } from 'react';
import MerchantCard from './MerchantCard';
import { merchantsData, featuredRetailers, disclaimer } from './Data';

const ITEMS_PER_PAGE = 6;

export function FeaturedRetailers() {
  return (
    <>
      <div className="portfolio__container container grid">
        {featuredRetailers.map(merchant => <MerchantCard key={merchant.id} merchant={merchant} />)}
      </div>
      <p className="merchant-disclaimer">{disclaimer}</p>
    </>
  );
}

const CompanyPortfolio = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(merchantsData.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentMerchants = merchantsData.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const pageStart = React.useRef(null);
  const lastPage = React.useRef(currentPage);
  React.useLayoutEffect(() => {
    if (lastPage.current === currentPage) return;
    lastPage.current = currentPage;
    pageStart.current.focus({preventScroll:true});
    pageStart.current.scrollIntoView({block:'start'});
  }, [currentPage]);

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <>
      <FeaturedRetailers />
      <details className="merchant-archive">
        <summary>Explore {merchantsData.length} more retailers</summary>
        <h4 ref={pageStart} tabIndex="-1" aria-live="polite" className="archive-heading">
          Retailers {startIndex + 1}–{startIndex + currentMerchants.length} of {merchantsData.length} · Page {currentPage} of {totalPages}
        </h4>
        <div className="portfolio__container container grid">
          {currentMerchants.map((merchant) => (
            <MerchantCard key={merchant.id} merchant={merchant} />
          ))}
        </div>
        <div className="portfolio__pagination">
          <button
            type="button"
            className="portfolio__item"
            onClick={handlePrev}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="portfolio__page-indicator">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            className="portfolio__item"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </details>
    </>
  );
};

export default CompanyPortfolio;
