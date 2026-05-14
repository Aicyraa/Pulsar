import { useState } from 'react'

function Score({ score }) {
   return (
      <>
         <div className="group">
            <span className="label">Score</span>
            <span className="score"> {score} </span>
         </div>
      </>
   )
}

export default Score
