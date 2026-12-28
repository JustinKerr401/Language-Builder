
// Styling
import './index.css'

// Components
import Sidebar from './Sidebar.jsx'
import Body from './Body.jsx'
import Dashboard from './bodies/Dashboard.jsx'
import PhonemeLibrary from './bodies/PhonemeLibrary.jsx'
import LanguageLibrary from './bodies/LanguageLibrary.jsx'
import WordGenerator from './bodies/WordGenerator.jsx'
import Dictionary from './bodies/Dictionary.jsx'

// React jazz
import React, { useState, createContext } from 'react'

// Export reference to body value and setter
export const BodyContext = createContext()
export const SetBodyContext = createContext()

function App() {

    // Body state variable
    const [body, setBody] = useState("Dashboard")
    // Core component state variable
    const [width, setWidth] = useState("300px")

    const bodyMap = {
        "Dashboard": Dashboard,
        "Phoneme Library": PhonemeLibrary,
        "Language Library": LanguageLibrary,
        "Word Generator": WordGenerator,
        "Dictionary": Dictionary
    }

    const BodyComponent = bodyMap[body]

    return (
        <>
        
        <SetBodyContext.Provider value={setBody}>
            <Sidebar width={width} setWidth={setWidth}/>
        </SetBodyContext.Provider>
        <BodyContext.Provider value={body}>
            <Body body={BodyComponent} width={width}/>
        </BodyContext.Provider>
        </>
    );
}

export default App