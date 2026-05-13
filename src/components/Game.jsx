import { useState, useEffect } from 'react'
import Card from './Card'
import Loading from './Loading'
import getImages from '../services/Data'
import '../css/Game.css'

function Game() {
   const [status, setStatus] = useState({ condition: 'playing', score: 0 })
   const [images, setImages] = useState([])
   const [scrambledImages, setScrambledImages] = useState([])
   const [animate, setAnimate] = useState(false)

   useEffect(() => {
      const controller = new AbortController()
      const signal = controller.signal
      getImages(signal).then(imgs => {
         setImages(imgs)
         setScrambledImages(imgs.slice(0, 10))
      })

      return () => {
         controller.abort()
      }
   }, [])

   function shuffle() {
      setAnimate(true)

      setTimeout(() => {
         const shuffled = [...images].sort(() => Math.random() - 0.5)
         setImages(shuffled)
         setScrambledImages(shuffled.slice(0, 10))
      }, 1200)

      setTimeout(() => {
         setAnimate(false)
      }, 1500)
   }

   if (images.length === 0) return <Loading />

   return (
      <div className="game">
         {scrambledImages.map((img, index) => (
            <Card
               key={img.id}
               url={img.url}
               shuffle={shuffle}
               animate={animate}
               index={index}
            />
         ))}
      </div>
   )
}

export default Game
