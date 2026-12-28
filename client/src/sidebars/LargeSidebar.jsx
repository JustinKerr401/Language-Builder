

import React, { useContext } from 'react'
import { SetBodyContext } from '../App.jsx'

function LargeSidebar({ setter: setSidebarState }){

    // Reference to setter
    const StateSetter = useContext(SetBodyContext)

    // Set the body state
    function chooseBody(event){
        const p = event.currentTarget.querySelector("p")
        StateSetter(prevBody => p.textContent)
    }

    // Mouse interaction with size changing element
    function mouseOverHeader(event){
        event.target.textContent = "click me to minimize the sidebar"
        event.target.style.fontSize = "1.1rem"
        event.target.style.fontStyle = "italic"
        event.target.style.cursor = "pointer"
    }
    function mouseOffHeader(event){
        event.target.textContent = "Language Builder"
        event.target.style.fontSize = "2rem"
        event.target.style.fontStyle = "normal"
    }
    function clickHeader(){
        setSidebarState("Small")
    }

    return(
        <>
        <h1 className='sidebar-header'
        onMouseEnter={mouseOverHeader}
        onMouseLeave={mouseOffHeader}
        onClick={clickHeader}>Language Builder</h1>
        <img src='../public/Language Builder Logo no text.png'></img>
        
        <div>
            <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                <i className="fa-solid fa-house"></i>
                <p>Dashboard</p>
            </div>
            <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                <i className="fa-solid fa-wave-square"></i>
                <p>Phoneme Library</p>
            </div>
            <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                <i className="fa-solid fa-pen-nib"></i>
                <p>Language Library</p>
            </div>
            <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                <i className="fa-solid fa-lightbulb"></i>
                <p>Word Generator</p>
            </div>
            <div className='sidebar-option' onClick={(event) => chooseBody(event)}>
                <i className="fa-solid fa-book"></i>
                <p>Dictionary</p>
            </div>
        </div>
        </>
    )
}

export default LargeSidebar