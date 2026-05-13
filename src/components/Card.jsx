import React from 'react'
import '../css/Card.css'
import CardBG from '../assets/card-bg.jpg'

function Card({ url, shuffle, animate, index }) {
   return (
      <div className={`card ${animate ? 'animate' : ''}`} onClick={shuffle}>
         <div
            className="card-inner"
            style={{ transitionDelay: `${index * 60}ms` }}>
            <img src={url} alt="Card Front" className="card-front" />
            <img src={CardBG} alt="Card Back" className="card-back" />
         </div>
      </div>
   )
}

export default Card
