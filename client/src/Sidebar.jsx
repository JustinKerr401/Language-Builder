import React, { useState } from 'react'

// Styles
import './Sidebar.css'

// Import 2 different states
import LargeSidebar from './sidebars/LargeSidebar.jsx'
import SmallSidebar from './sidebars/SmallSidebar.jsx'

function Sidebar(props){

    // Sidebar state variable
    const [sidebarState, setSidebarState] = useState("Large")

    // State map
    const stateMap = {
        "Large": LargeSidebar,
        "Small": SmallSidebar
    }

    // Set state
    const ProperState = stateMap[sidebarState]

    // Get proper width
    props.setWidth(oldWidth => sidebarState == "Large" ? "300px" : "66px")

    return (
        <aside style={{ width: props.width }}>
            {ProperState && <ProperState setter={setSidebarState}/>}
        </aside>
    )

}


export default Sidebar