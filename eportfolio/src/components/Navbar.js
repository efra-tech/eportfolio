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
  let smallIconShow = 'hide'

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
    smallIconShow = 'show';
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
    <nav onMouseOver={changeBrandOn} onMouseOut={changeBrandOff} className={'main site-nav' + (brandShow ? ' is-expanded' : '')}>
      <ul className='navbar navbar-nav site-nav-list'>

        <li className='d-flex site-nav-brand'>
          <NavLink to="/" className='d-flex site-nav-link'>
            <div className='nav-icon'><FontAwesomeIcon icon={ faHandScissors } className="site-nav-brand-icon" style={{color: brandProp, animation: ani}}/></div>
            <div className='nav-name site-nav-brand-name' style={{color: brandProp}}><p>Efra</p>Ahsan</div>
          </NavLink>
        </li>

        <div className="site-nav-spacer"></div>

        <li className='nav-item' onMouseOver={hoverHighlightOn} onMouseOut={hoverHighlightOff}>
          <NavLink to="/" className='d-flex site-nav-link'>
            <div className='nav-icon'><FontAwesomeIcon icon={faFingerprint} className="site-nav-icon" style={{color: li1color}}/></div>
            <div className='nav-name site-nav-label' style={{color: li1color}}>bio</div>
          </NavLink>
        </li>

        <li className='nav-item' onMouseOver={hoverHighlightOn2} onMouseOut={hoverHighlightOff2}>
          <NavLink to="/resume" className='d-flex site-nav-link'>
            <div className='nav-icon'><FontAwesomeIcon icon={faPenRuler} className="site-nav-icon site-nav-icon-resume" style={{color: li2color}}/></div>
            <div className='nav-name site-nav-label' style={{color: li2color}}>{'  resume'}</div>
          </NavLink>
        </li>

        <li className='nav-item' onMouseOver={hoverHighlightOn3} onMouseOut={hoverHighlightOff3}>
          <NavLink to="/portfolio" className='d-flex site-nav-link'>
            <div className='nav-icon'><FontAwesomeIcon icon={faLayerGroup} className="site-nav-icon" style={{color: li3color}}/></div>
            <div className='nav-name site-nav-label' style={{color: li3color}}>portfolio</div>
          </NavLink>
        </li>

        <li className='d-flex site-nav-social'>
          <li className={'nav-item p-3 ' + smallIconShow} onMouseOver={hoverHighlightOnSmall} onMouseOut={hoverHighlightOffSmall}>
            <Link rel="noreferrer" target="_blank" to="https://www.linkedin.com/in/efra-ahsan-4b49a0228/" className='d-flex'>
              <div className='nav-icon'><FontAwesomeIcon icon={faLinkedin} className="site-nav-social-icon" /></div>
            </Link>
          </li>

          <li className={'nav-item p-3 ' + smallIconShow} onMouseOver={hoverHighlightOnSmall} onMouseOut={hoverHighlightOffSmall}>
            <Link rel="noreferrer" target="_blank" to="https://github.com/efra-tech" className='d-flex'>
              <div className='nav-icon'><FontAwesomeIcon icon={faGithubSquare} className="site-nav-social-icon" /></div>
            </Link>
          </li>

          <li className={'nav-item p-3 ' + smallIconShow} onMouseOver={hoverHighlightOnSmall} onMouseOut={hoverHighlightOffSmall}>
            <Link rel="noreferrer" target="_blank" to="https://www.fiverr.com/efra3ahsan?public_mode=true" className='d-flex'>
              <div className='nav-icon'><img src={Logo} alt="Fiverr logo" className="site-nav-fiverr" /></div>
            </Link>
          </li>
        </li>
      </ul>
    </nav>
  );
}
