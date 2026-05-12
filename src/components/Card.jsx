import React from 'react'
import '../css/Card.css'

function Card({ url, shuffle, animate, index }) {
   return (
      <div className={`card ${animate ? 'animate' : ''}`} onClick={shuffle} style={{transitionDelay: `${index * 60}ms`}}>
         <img src={url} alt="Card" />
      </div>
   )
}

export default Card
