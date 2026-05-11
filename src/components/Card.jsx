import React from 'react'
import '../css/Card.css'

function Card({ url, shuffle }) {
   return (
      <div className="card" onClick={shuffle}>
         <img src={url} alt="Card" />
      </div>
   )
}

export default Card
