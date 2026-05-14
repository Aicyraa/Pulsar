import { useState } from 'react'
import './css/App.css'
import Menu from './components/Menu'
import Game from './components/Game'
import Loading from './components/Loading'

function App() {
   const [isPlaying, setIsPlaying] = useState(false)
   return (
      <>
         {isPlaying ? (
            <Game />
         ) : (
            <Menu playingHandler={setIsPlaying} />
         )}
      </>
   )
}

export default App
