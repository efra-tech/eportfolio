import React from 'react';
import resume from './AHSANE26_Resume_SOX.pdf';


export function ResumeBtn(props){


  return(
    <div className='resume-backback resume-pdf-panel'>
      <object data={resume} type="application/pdf" className="resume-pdf-object">Resume PDF</object>
    </div>
  );

}
