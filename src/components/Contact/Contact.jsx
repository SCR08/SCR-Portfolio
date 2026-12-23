import {Mark} from '../Home/Artifacts'
import React from 'react';
import './contact.css';

const Contact = () => {
  return (
    <section className="contact section" id="contact">
      <h2 className="section__title">Get in touch</h2>
      <span className="section__subtitle">Freelance projects and remote roles · English or Spanish</span>

      <div className="contact__container container grid">
        <div className="contact__content">
          <h3 className="contact__title">Professional profiles</h3>

          <div className="contact__info">
            <div className="contact__card">
              <Mark name="letter"/>
              <h3 className="contact__card-title">Email</h3>
              <span className="contact__card-data">scruzr08@outlook.com</span>
              <a href="mailto:scruzr08@outlook.com" className="contact__button">Send an email →</a>
            </div>

            <div className="contact__card">
              <Mark name="quill"/>
              <h3 className="contact__card-title">LinkedIn</h3>
              <span className="contact__card-data">sebastian-cruz-r</span>
              <a href="https://www.linkedin.com/in/sebastian-cruz-r/" target="_blank" rel="noopener noreferrer" className="contact__button">View profile →</a>
            </div>

            <div className="contact__card">
              <Mark name="code"/>
              <h3 className="contact__card-title">GitHub</h3>
              <span className="contact__card-data">SCR08</span>
              <a href="https://github.com/SCR08" target="_blank" rel="noopener noreferrer" className="contact__button">View repositories →</a>
            </div>
          </div>
        </div>

        <div className="contact__content contact__pitch">
          <p className="contact__eyebrow">Work with me</p>
          <h3 className="contact__pitch-title">What should your visitors be able to do?</h3>
          <p>Send me a link to your site and tell me where people get stuck. If you’re starting from scratch, a few lines about your idea and timeline are enough.</p>
          <a href="mailto:scruzr08@outlook.com?subject=Web%20opportunity%20for%20Sebastian%20Cruz" className="button button--flex">Email Sebastian</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
