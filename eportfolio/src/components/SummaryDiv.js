import { React } from 'react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';

import img from '../imgs/GM.Instagram.HackConsc.jpeg';

export default function SummaryDiv(props) {
  return(
    <div className='resume-backback publications-panel'>

      <div className='staticTop'>
        <h1 className='p-2 publications-title'>Achievements & Publications</h1>
      </div>

      <div className='resume-back publications-scroll'>
        <h1 className="publications-heading">Achievements</h1>
        <div className="publication-item">
          <p className='pt-4'><em className="publication-role">Scrimba</em> - Programming Certifications</p>
            <p className="publication-date">Sept 2025 - Present</p>
            <p className="publication-copy">Supercharged Mozilla MDN learning and creating online projects.</p>
        </div>
        <div className="publication-item publication-item-alt">
          <p className='pt-4'><em className="publication-role">Polling and Open Data Initiative @ UW</em> - Data Analyst Initiate</p>
            <p className="publication-date">Dec 2022</p>
            <p className="publication-copy">Drafting of an exploratory data analysis of crisis contact trends observed about Seattle's UDistrict to broaden understanding of police data for a public safety project.</p>
        </div>
        <div className="publication-item publication-item-alt">
          <p className='pt-4'><em className="publication-role">Neuroscience Undergraduate Reading Program</em> - Educational Presenter</p>
            <p className="publication-date">Sept 2022 - Dec 2022</p>
            <p className="publication-copy">Presented a fun overview of literature surveying the human-computer interaction with voice-user interface.</p>
        </div>
        <div className="publication-item">
          <p className='pt-4'><em className="publication-role">The Citizens Foundation-USA UW Chapter</em> - Events Coordinator</p>
            <p className="publication-date">March 2022 - Dec 2022</p>
            <p className="publication-copy">Spearheaded fundraising campaigns from ideation to execution raising $13K for underprivileged children education in Pakistan.</p>
        </div>
        <div className="publication-item publication-item-alt">
          <p className='pt-4'><em className="publication-role">Pakistani Students Association</em> - Social Media & Design Coordinator</p>
            <p className="publication-date">Sept 2021 - June 2022</p>
            <p className="publication-copy">Design and posting of Instagram infographics, overall social media management, and maintainence of positive relations with affiliated on-campus organizations and sponsorships.</p>
        </div>
        <div className="publication-item publication-item-alt">
          <p className='pt-4'><em className="publication-role">Synaptech @ UW</em> - Programming, Design Lead, Website Team Lead</p>
            <p className="publication-date">Sept 2021 - June 2023</p>
            <p className="publication-copy"><em className="publication-subdate">Sept 2022 - June 2023<a className='p-2'></a></em>Website Project: Development of React.JS siteware and brandbook to commercialize student on-campus Software & Hardware club.</p>
            <p className="publication-copy"><em className="publication-subdate">Mar 2022 - Sept 2022<a className='p-2'></a></em>Website Project: High-fidelity prototyping to create feasible, accessible, and cohesive definition of organization brand.</p>
            <p className="publication-copy"><em className="publication-subdate">Sept 2021 - Feb 2022<a className='p-2'></a></em>SmartMusic Project: A classification model to interpret user enjoyment of a music segment, given continuous user brainwave data collected via EEG headband.</p>
        </div>

        <h1 className="publications-heading publications-heading-spaced">Publications</h1>

        <div id='key' className='publication-card-wrap'>
          <a href='https://greymattersjournal.org/hacking-consciousness-mindfulness-meditation-ego-death-and-enlightenment-engineering/' rel="noreferrer" target='_blank'><div className='card publication-card'>
            <div className='publication-card-body'>
              <img className="card-img-top publication-card-img" src={img} alt="Illustration from article: Free From Ego" />
              <div className='card-body'>
                <h1 className='card-title pb-2 publication-card-title'>Hacking Consciousness: Mindfulness Meditation, Ego Death, and Enlightenment Engineering</h1>
                <p className='card-text publication-card-meta'>Grey Matters Undergraduate Neuroscience Journal, Issue 25</p>
                <p className='card-text publication-card-meta'>15 OCT 2023</p>
                <a className='pubHyperLink' rel="noreferrer" target="_blank" href="https://www.linkedin.com/posts/efra-ahsan-4b49a0228_hacking-consciousness-mindfulness-meditation-activity-7138436623712600064-NQeI?utm_source=share&utm_medium=member_desktop"><FontAwesomeIcon icon={faLinkedin} className="publication-linkedin" /></a>
              </div>
            </div>
          </div></a>
        </div>
      </div>

    </div>
  );
}
