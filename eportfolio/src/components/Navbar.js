import { React, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLayerGroup, faFingerprint, faPenRuler, faHandScissors } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithubSquare } from '@fortawesome/free-brands-svg-icons';

import Logo from './fiverr-square-svgrepo-com.svg';


export default function Navbar(props) {

  const activeColor = '#FFD000';
  const deactiveColor = '#FFD999';

  let ani = "none";
  let brandProp = deactiveColor;

  const [brandShow, setBrandShow] = useState(false);
  function changeBrandOn(evt){
    setBrandShow(true);
  }
  function changeBrandOff(evt){
    setBrandShow(false);
  }
  if(brandShow === true) {
    brandProp = activeColor;
    ani = "shake 0.9s"
  } else {
    brandProp = deactiveColor;
  }

  let li1color = deactiveColor;
  const [li1, setli1] = useState(false);
  function hoverHighlightOn(evt){
    setli1(true);
  }
  function hoverHighlightOff(evt){
    setli1(false);
  }
  if(li1 === true) {
    li1color = activeColor;
  } else {
    li1color = deactiveColor;
  }

  let li2color = deactiveColor;
  const [li2, setli2] = useState(false);
  function hoverHighlightOn2(evt){
    setli2(true);
  }
  function hoverHighlightOff2(evt){
    setli2(false);
  }
  if(li2 === true) {
    li2color = activeColor;
  } else {
    li2color = deactiveColor;
  }

  let li3color = deactiveColor;
  const [li3, setli3] = useState(false);
  function hoverHighlightOn3(evt){
    setli3(true);
  }
  function hoverHighlightOff3(evt){
    setli3(false);
  }
  if(li3 === true) {
    li3color = activeColor;
  } else {
    li3color = deactiveColor;
  }

  function hoverHighlightOnSmall(evt){
    evt.target.style.color = "#d7d7d7";
    evt.target.style.filter = "invert(78%) sepia(0%) saturate(2516%) hue-rotate(315deg) brightness(108%) contrast(102%)";
  }
  function hoverHighlightOffSmall(evt){
    evt.target.style.color = deactiveColor;
    evt.target.style.filter = 'invert(42%) sepia(9%) saturate(3133%) hue-rotate(179deg) brightness(104%) contrast(92%)';
  }


  return (
    <nav className="main site-nav">
      <div className="site-nav-bar">
        <div className="site-nav-left">
          <NavLink to="/" className="site-nav-brand" onMouseOver={changeBrandOn} onMouseOut={changeBrandOff}>
            <FontAwesomeIcon icon={faHandScissors} className="site-nav-brand-icon" style={{color: brandProp, animation: ani}} />
            <span className="site-nav-brand-name" style={{color: brandProp}}><span>Efra</span><span>Ahsan</span></span>
          </NavLink>

          <div className="site-nav-social">
            <Link rel="noreferrer" target="_blank" to="https://www.linkedin.com/in/efra-ahsan-4b49a0228/" className="site-nav-social-link" onMouseOver={hoverHighlightOnSmall} onMouseOut={hoverHighlightOffSmall} aria-label="LinkedIn">
              <FontAwesomeIcon icon={faLinkedin} className="site-nav-social-icon" />
            </Link>
            <Link rel="noreferrer" target="_blank" to="https://github.com/efra-tech" className="site-nav-social-link" onMouseOver={hoverHighlightOnSmall} onMouseOut={hoverHighlightOffSmall} aria-label="GitHub">
              <FontAwesomeIcon icon={faGithubSquare} className="site-nav-social-icon" />
            </Link>
            <Link rel="noreferrer" target="_blank" to="https://www.fiverr.com/efra3ahsan?public_mode=true" className="site-nav-social-link" onMouseOver={hoverHighlightOnSmall} onMouseOut={hoverHighlightOffSmall} aria-label="Fiverr">
              <img src={Logo} alt="Fiverr logo" className="site-nav-fiverr" />
            </Link>
          </div>
        </div>

        <ul className="site-nav-links">
          <li onMouseOver={hoverHighlightOn} onMouseOut={hoverHighlightOff}>
            <NavLink to="/" className="site-nav-link">
              <FontAwesomeIcon icon={faFingerprint} className="site-nav-icon" style={{color: li1color}} />
              <span className="site-nav-label" style={{color: li1color}}>bio</span>
            </NavLink>
          </li>
          <li onMouseOver={hoverHighlightOn2} onMouseOut={hoverHighlightOff2}>
            <NavLink to="/resume" className="site-nav-link">
              <FontAwesomeIcon icon={faPenRuler} className="site-nav-icon" style={{color: li2color}} />
              <span className="site-nav-label" style={{color: li2color}}>resume</span>
            </NavLink>
          </li>
          <li onMouseOver={hoverHighlightOn3} onMouseOut={hoverHighlightOff3}>
            <NavLink to="/portfolio" className="site-nav-link">
              <FontAwesomeIcon icon={faLayerGroup} className="site-nav-icon" style={{color: li3color}} />
              <span className="site-nav-label" style={{color: li3color}}>portfolio</span>
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
