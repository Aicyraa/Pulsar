import { useState, useEffect } from 'react'
import Score from './Score'
import Card from './Card'
import Loading from './Loading'
import getImages from '../services/Data'

import '../css/Game.css'

function Game() {
   const [status, setStatus] = useState({
      condition: 'playing',
      score: 0,
   })
   const [images, setImages] = useState([])
   const [scrambledImages, setScrambledImages] = useState(
      [],
   )
   const [animate, setAnimate] = useState(false)

   useEffect(() => {
      const controller = new AbortController()
      const signal = controller.signal
      getImages(signal).then(imgs => {
         setImages(imgs)
         setScrambledImages(imgs.slice(0, 10))
      })

      return () => {
         controller.abort('Prevent duplication call')
      }
   }, [])

   function checkCard(e) {
      const targetImage = scrambledImages.filter(
         image => image.id == e.target.id,
      )[0]
      if (targetImage.isClicked) {
         setStatus({ ...status, condition: 'loss' })
      } else {
         const newImages = [...images].map(image =>
            image.id == targetImage.id
               ? { ...image, isClicked: true }
               : image,
         )
         const newStatus = {
            ...status,
            score: status.score + 1,
         }
         shuffle(newImages, newStatus)
      }
   }

   function shuffle(newImages = images, newStatus) {
      setAnimate(true)

      setTimeout(() => {
         const shuffled = newImages.sort(
            () => Math.random() - 0.5,
         )
         setImages(shuffled)
         setStatus(newStatus)
         setScrambledImages(shuffled.slice(0, 10))
      }, 1200)

      setTimeout(() => {
         setAnimate(false)
      }, 1500)
   }

   function restart() {
      const status = { condition: 'playing', score: 0 }
      const shuffled = [...images]
         .map(image => ({ ...image, isClicked: false }))
         .sort(() => Math.random() - 0.5)
      setStatus(status)
      shuffle(shuffled, status)
   }

   if (images.length === 0) return <Loading />

   return (
      <div className="game">
         <div className="game-header">
            <Score
               score={status.score}
               totalClick={status.totalCLick}
            />
         </div>
         <div
            className={`game-body ${status.condition == 'loss' ? 'restart' : ''}`}>
            {scrambledImages.map((img, index) => (
               <Card
                  key={img.id}
                  id={img.id}
                  url={img.url}
                  checkCard={checkCard}
                  animate={animate}
                  index={index}
               />
            ))}
         </div>
         <div className="game-footer">
            {status.condition == 'loss' && (
               <button type="button" onClick={restart}>
                  Restart
               </button>
            )}
         </div>
      </div>
   )
}

export default Game
