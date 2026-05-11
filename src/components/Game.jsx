import { useState, useRef, useEffect } from 'react'
import getImages from '../services/Data'

function Game() {
   // 1. Req data when mounted and store it as ref (30 Data)
   // 2. Every time user scores remove replace 1 unclicked iamge
   // 3. Check everytime if player clicked the same image

   // Way to track the clicked images
   const [status, setStatus] = useState({
      condition: 'playing',
      score: 0,
   })

   const Cards = useRef()

   useEffect(() => {
      getImages().then(images => Cards.current(images))
   }, [])

   return <div>Game</div>
}

export default Game
