import React from 'react'
import '../css/Menu.css'

function Menu({ playingHandler }) {
   return (
      <div className="menu">
         <h1 id="title"> Pulsar </h1>
         <button
            type="button"
            onClick={() => playingHandler(true)}
            id="start-btn">
            Start
         </button>
      </div>
   )
}

export default Menu
