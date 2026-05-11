import { useState, useEffect } from 'react'
import Card from './Card'
import Loading from './Loading'
import getImages from '../services/Data'
import '../css/Game.css'

function Game() {
   const [status, setStatus] = useState({ condition: 'playing', score: 0 })
   const [images, setImages] = useState([])
   const [scrambledImages, setScrambledImages] = useState([]) 

   useEffect(() => {
      getImages().then(imgs => {
         setImages(imgs)
         setScrambledImages(imgs.slice(0, 10)) 
      })
   }, [])

   function shuffle() {
      const shuffled = [...images].sort(() => Math.random() - 0.5)
      setImages(shuffled)
      setScrambledImages(shuffled.slice(0, 10)) 
   }

   if (images.length === 0) return <Loading />

   return (
      <div className="game">
         {scrambledImages.map(img => (
            <Card key={img.id} url={img.url} shuffle={shuffle} /> // ✅ img.image
         ))}
      </div>
   )
}

export default Game
