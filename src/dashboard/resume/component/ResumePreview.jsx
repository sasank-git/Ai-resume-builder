import React, { useContext } from 'react'
import { ResumeInfoContext } from '../../../context/ResumeInfoContext'
import PersonalDetailsPreview from './preview/PersonalDetailsPreview'

function ResumePreview() {
    const{resumeInfo,setResumeInfo}=useContext(ResumeInfoContext)
  return (
    <div>
       { /*personal details*/}
       <PersonalDetailsPreview resumeInfo={resumeInfo}/>
       { /*summary*/}
       { /*professional experience*/}
       { /*Education*/}
       { /*skills*/}
    </div>
  )
}

export default ResumePreview 