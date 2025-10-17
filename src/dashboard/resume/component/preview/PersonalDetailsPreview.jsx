import React from 'react'

function PersonalDetailsPreview({resumeInfo}) {
  return (
    <div>
        <h2>{resumeInfo?.firstname}{resumeInfo?.lastname}</h2>
    </div>
  )
}

export default PersonalDetailsPreview