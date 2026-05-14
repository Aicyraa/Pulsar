import '../css/Card.css'
import { useState } from 'react'
import CardBG from '../assets/card-bg.jpg'
import CardFallback from '../assets/fallback.jpg'

function Card({ id, url, checkCard, animate, index }) {
   const [loaded, setLoaded] = useState(false)

   return (
      <div
         className={`card ${animate ? 'animate' : ''}`}
         onClick={checkCard}>
         <div
            className="card-inner"
            style={{
               transitionDelay: animate
                  ? `${index * 60}ms`
                  : '0ms',
            }}>
            <img
               src={url}
               id={id}
               className="card-front"
               style={{ opacity: `${loaded ? 1 : 0}` }}
               onLoad={() => setLoaded(true)}
               onError={e => {
                  e.target.onerror = null
                  e.target.src = CardFallback
                  setLoaded(true)
               }}
            />
            <img
               src={CardBG}
               alt="Card Back"
               className="card-back"
            />
         </div>
      </div>
   )
}

export default Card
