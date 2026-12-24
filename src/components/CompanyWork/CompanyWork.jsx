import StudyLink from '../CaseStudy/StudyLink'
import React, { useState } from 'react';
import CompanyPortfolio from './CompanyPortfolio';
import CaseStudy from '../CaseStudy/CaseStudy';
import ExperienceCards from './ExperienceCards';
import { everbridalPlatforms, everbridalWork, freelanceWork } from './Data';
import './companyWork.css';

const workAreas = [
  { id: 'nmg', label: 'NMG Migrations' },
  { id: 'everbridal', label: 'EverBridal' },
  { id: 'freelance', label: 'Freelance' }
];

const CompanyWork = () => {
  const [activeArea, setActiveArea] = useState(() => {
    const area = new URLSearchParams(window.location.search).get('area')
    return workAreas.find(item => item.id === area)?.id || 'nmg'
  });

  function navigate(event, index) {
    const last = workAreas.length - 1;
    const next = { ArrowLeft: index ? index - 1 : last, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last };
    if (!Object.hasOwn(next, event.key)) return;
    event.preventDefault();
    const area = workAreas[next[event.key]];
    setActiveArea(area.id);
    document.getElementById('work-tab-' + area.id).focus();
  }

  return (
    <section className="professional-work section" id="my-work">
      <h2 className="section__title">Experience</h2>
      <span className="section__subtitle">Retail migrations, registration forms and freelance projects</span>

      <div className="work-area__tabs container" role="tablist" aria-label="Professional work areas">
        {workAreas.map((area, index) => (
          <button
            type="button"
            role="tab"
            id={`work-tab-${area.id}`}
            aria-selected={activeArea === area.id}
            aria-controls="work-panel"
            tabIndex={activeArea === area.id ? 0 : -1}
            onKeyDown={event => navigate(event, index)}
            className={`work-area__tab ${activeArea === area.id ? 'work-area__tab--active' : ''}`}
            onClick={() => setActiveArea(area.id)}
            key={area.id}
          >
            {area.label}
          </button>
        ))}
      </div>

      <div
        className="work-area__panel container"
        id="work-panel"
        role="tabpanel"
        aria-labelledby={`work-tab-${activeArea}`}
        tabIndex="0"
      >
        {activeArea === 'nmg' && (
          <div className="work-area__content">
            <div className="work-area__intro">
              <span>Nationwide Marketing Group · Since March 2024</span>
              <h3>Moving independent retailers to a new CMS</h3>
              <p>I worked with the design, migration and account teams to rebuild stores ranging from 10 to 60 pages.</p>
            </div>
            <CaseStudy />
            <StudyLink className="out" href="/work/retail-migrations/">Read the migration case study →</StudyLink>
            <div className="work-area__portfolio-heading">
              <h3>Six stores worth exploring</h3>
              <p>A mattress shopper might start with a size. Someone furnishing a dining room might start with a table. Here’s how six retailers organize their catalogs.</p>
            </div>
            <CompanyPortfolio />
          </div>
        )}

        {activeArea === 'everbridal' && (
          <div className="work-area__content">
            <div className="work-area__intro">
              <span>EverBridal - Contractor</span>
              <h3>From a client’s website to their inbox</h3>
              <p>I built registration forms, connected them to GoHighLevel and set up the team’s first web development workflow.</p>
            </div>
            <ExperienceCards items={everbridalWork} />
            <div className="platform-ecosystem" aria-labelledby="everbridal-platforms-title">
              <div className="platform-ecosystem__heading">
                <span>Platform experience</span>
                <h3 id="everbridal-platforms-title">Platforms I worked with</h3>
              </div>
              <div className="platform-ecosystem__grid">
                {everbridalPlatforms.map((group) => (
                  <article className="platform-ecosystem__group" key={group.id}>
                    <h4>{group.title}</h4>
                    <p>{group.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeArea === 'freelance' && (
          <div className="work-area__content">
            <div className="work-area__intro">
              <span>Freelance & contract engagements</span>
              <h3>Client projects</h3>
              <p>A custom WordPress site, a bilingual email library and a React Native app.</p>
            </div>
            <ExperienceCards items={freelanceWork} />
            <div className="work-area__cta">
              <p>Have a web implementation, CMS migration, or front-end project in mind?</p>
              <a className="button" href="mailto:scruzr08@outlook.com">Discuss a project</a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CompanyWork;
