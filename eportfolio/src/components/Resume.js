import { React, useState } from 'react';

import { ResumeBtn } from './ResumeBtn';
import SummaryDiv from './SummaryDiv';

export default function Resume(props) {
  const [activeBtn, setActiveBtn] = useState(0);

  var [boxMain, setBoxMain] = useState(
    <div className="resume-panel-wrap">
      <ResumeBtn />
    </div>
  );

  function handleClickPaper(event, props){
    setBoxMain(
      <div className="resume-panel-wrap">
        <div className='my-5 rc'>
          <ResumeBtn />
        </div>
      </div>
    );
    setActiveBtn(0);
  }
  function handleClickSummary(event, props){
    setBoxMain(
      <div className="resume-panel-wrap">
        <SummaryDiv />
      </div>
    );
    setActiveBtn(1);
  }

  return (
    <div className='a resume-page'>
      <div className="deco-line deco-line-gray"></div>
      <div className="deco-line deco-line-gray deco-line-short"></div>
      <div className='resume-tabs'>
        <div onClick={handleClickPaper} className='latButton resume-tab' style={{backgroundColor: activeBtn === 0 ? '#AAB3C6' : '#4c76bd'}}>
          <p>Resume</p>
        </div>
        <div id='parent' onClick={handleClickSummary} className='latButton resume-tab resume-tab-wide' style={{backgroundColor: activeBtn === 1 ? '#AAB3C6' : '#4c76bd'}}>
          <p>Publications</p>
        </div>
      </div>

      {boxMain}
    </div>
  );
}
