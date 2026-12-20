import React from 'react';

import Efra from '../imgs/pofo-1.jpg';

export default function Bio(props) {
  return (
    <div className='a bio-page'>
      <div className="deco-line deco-line-pink"></div>
      <div className="deco-line deco-line-gray"></div>

      <div className='resume-backback bio-panel'>
          <img src={Efra} alt='my self portrait' className="bio-photo" />
        <h2 className='pt-0 bio-heading'>My name is Efra Ahsan</h2>
        <div className='bio-copy'>
          <h5 className="bio-tagline">
            I like developing apps and ideas
          </h5>
          <div className='biobox pt-3 bio-text'>
            <p>I am a recent graduate from the University of Washington’s Information School, where I earned a B.S. in Informatics. I specialize in Full Stack Engineering with a strong interest in the intersections between technology, design, and the human experience. You can explore my my <a className='bio-p1-a' style={{fontWeight: '900'}} href='/resume'>resume</a> and <a className='bio-p1-a' style={{fontWeight: '900'}} href='/portfolio'>portfolio</a> for a closer look at my work.</p>
            <p>A bit about me:</p>
            <p>My journey into tech was fueled by questions over conventions. I began college engrossed by scientific method and quickly found my passion in creative and technical experimentation. Through hands-on involvement with graphic design tools, software products, and even brain-computer interface simulations, I discovered a deep interest in how emerging technologies can shape how we interact with the world. My time with the undergraduate neurotechnology club at UW allowed me to explore machine learning, data programming, and newfound consciousness studies, eventually leading me to publish a collaborative <a className='bio-p1-a' style={{fontWeight: '300'}} href='https://www.linkedin.com/posts/efra-ahsan-4b49a0228_hacking-consciousness-mindfulness-meditation-activity-7138436623712600064-NQeI/?utm_source=share&utm_medium=member_desktop'>science editorial</a> on the neuroscience of mindfulness and consciousness hacking.</p>
            <p>Outside the classroom, I was constantly experimenting with ways to make an impact—whether that meant hacking together fundraising systems for social causes or building community frameworks through groups like The Citizens Foundation-USA and the Pakistani Students Association, or helping launch <a target="_blank" rel='noreferrer' href='https://www.synaptechuw.org'>synaptechuw.org</a>. These roles were more than leadership—they were creative labs where I got to test ideas, solve real-world problems, and pick up the communication and strategic skills that now help me collaborate with clients and bring digital projects to life.</p>
            <p>Since graduating, I’ve worked independently on software development with startups and businesses, helping turn early ideas into polished, launch-ready products. Whether I am building a React SPA or shaping a brand-aligned UI system, I approach each project with a strong sense of ownership, clear communication, and a focus on quality. These experiences have made me adaptable, resourceful, and shaped the values and insight that allow me to bring an entrepreneurial mindset to every engagement.</p>
            <p>I am now looking to join a full-time team where I can keep growing, contribute to bold ideas, and help build digital products that make a real impact in people’s lives and the markets they serve.</p>
            <p>Take a look at my <a className='bio-p1-a' style={{fontWeight: '900'}} href='/resume'>resume</a> and <a className='bio-p1-a' style={{fontWeight: '900'}} href='/portfolio'>portfolio</a>—and feel free to reach out. I would love to connect. </p>
          </div>
          <p className="bio-credit">all icons on this website are from <a href='https://fontawesome.com/' target='_blank' rel='noreferrer'>FontAwesome</a></p>
        </div>
      </div>

      <div className="bio-deco-desktop">
        <div className="deco-line deco-line-pink deco-line-spaced"></div>
        <div className="deco-line deco-line-gray"></div>
        <div className="deco-line deco-line-gray"></div>
        <div className="deco-line deco-line-pink deco-line-spaced"></div>
        <div className="deco-line deco-line-gray"></div>
        <div className="deco-line deco-line-gray"></div>
        <div className="deco-line deco-line-pink"></div>
        <div className="deco-line deco-line-pink"></div>
        <div className="deco-line deco-line-gray deco-line-spaced"></div>
        <div className="deco-line deco-line-pink"></div>
        <div className="deco-line deco-line-gray"></div>
        <div className="deco-line deco-line-gray"></div>
      </div>
    </div>
  );
};
