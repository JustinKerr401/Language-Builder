import React, { useState, useEffect } from 'react'

// Styles
import './Sidebar.css'

// Import 2 different states
import LargeSidebar from './sidebars/LargeSidebar.jsx'
import SmallSidebar from './sidebars/SmallSidebar.jsx'

function Sidebar(props) {

    // Sidebar state variable
    const [sidebarState, setSidebarState] = useState("Large")

    // State map
    const stateMap = {
        "Large": LargeSidebar,
        "Small": SmallSidebar
    }

    const ProperState = stateMap[sidebarState]

    // Update width when sidebarState changes
    useEffect(() => {
        props.setWidth(sidebarState === "Large" ? "300px" : "66px")
    }, [sidebarState])

    return (
        <aside style={{ width: props.width }}>
            <div key={sidebarState} className="sidebarContent">
                {ProperState && <ProperState setter={setSidebarState}/>}
            </div>
        </aside>
    )
}

export default Sidebar