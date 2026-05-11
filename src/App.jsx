import { useState } from 'react'
import './App.css'
import Menu from './components/Menu'
import Game from './components/Game'

function App() {
   const [isPlaying, setIsPlaying] = useState(false)
   return <>{isPlaying ? <Game /> : <Menu playingHandler={setIsPlaying}/>}</>
}

export default App
