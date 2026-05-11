import { useState, useRef, useEffect } from 'react'
import Card from './Card'
import getImages from '../services/Data'
import '../css/Game.css'

function Game() {
   // 1. Req data when mounted and store it as ref (17 Data)
   // 2. Every time user scores remove replace 1 unclicked iamge
   // 3. Check everytime if player clicked the same image
   // Way to track the clicked images

   const [status, setStatus] = useState({
      condition: 'playing',
      score: 0,
   })
   
   const [images, setImages] = useState([])
   
   // Sets ref
   // Set currCard
   // render

   useEffect(() => {
      getImages().then(images => setImages(images))
   }, [])

   function shuffle() {
      const shuffled = [...images].sort(() => Math.random() - 0.5)
      setImages(shuffled)
   }

   if (images.length === 0) {
      return <div> Fetching Cards... </div>
   }

   return (
      <div className="game">
         {images.map(img => (
            <Card key={img.id} url={img.url} shuffle={shuffle} />
         ))}
      </div>
   )
}

export default Game
