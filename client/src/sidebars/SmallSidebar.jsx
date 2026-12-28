

import React, { useContext } from 'react'
import { SetBodyContext } from '../App.jsx'

function SmallSidebar({ setter: setSidebarState }){

    // Reference to setter
    const StateSetter = useContext(SetBodyContext)

    // Set the body state
    function chooseBody(value){
        StateSetter(prevBody => value)
    }

    // Mouse interaction with size changing element
    function mouseOverHeader(event){
        event.target.style.cursor = "pointer"
    }
    function clickHeader(){
        setSidebarState("Large")
    }

    return(
        <>
        <h1 src='../public/Language Builder Logo no text.png' 
        title='Click me to enlarge the sidebar'
        onMouseEnter={mouseOverHeader}
        onClick={clickHeader}>LB</h1>
        <div style={{ height: '210px' }}></div>
        <div>
            <i className="fa-solid fa-house sidebar-small-icon" onClick={() => chooseBody("Dashboard")}></i><br />
            <i className="fa-solid fa-wave-square sidebar-small-icon" onClick={() => chooseBody("Phoneme Library")}></i><br />
            <i className="fa-solid fa-pen-nib sidebar-small-icon" onClick={() => chooseBody("Language Library")}></i><br />
            <i className="fa-solid fa-lightbulb sidebar-small-icon" onClick={() => chooseBody("Word Generator")}></i><br />
            <i className="fa-solid fa-book sidebar-small-icon" onClick={() => chooseBody("Dictionary")}></i>
        </div>
        
        </>
    )
}


export default SmallSidebar