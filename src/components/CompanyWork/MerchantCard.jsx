import React from 'react';
import placeholder from '../../assets/companies/placeholder.svg';

const MerchantCard = ({ merchant }) => (
  <a
    className="merchant-card portfolio__card"
    href={merchant.url}
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      className="merchant-preview"
      src={merchant.image || placeholder}
      alt=""
      loading="lazy"
      onError={event => {
        if (event.currentTarget.getAttribute('src') !== placeholder) {
          event.currentTarget.src = placeholder;
        }
      }}
    />
    <span className="merchant-link">{merchant.name} <span aria-hidden="true">↗</span></span>
    {merchant.caption && <span className="merchant-caption">{merchant.caption}</span>}
  </a>
);

export default MerchantCard;
