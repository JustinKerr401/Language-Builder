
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
import React, { useState, useEffect, createContext } from 'react'

// Export reference to body text
export const BodyContext = createContext()

function App() {

    const [body, setBody] = useState("Dashboard")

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
        <Sidebar setBody={setBody}/>
        <BodyContext.Provider value={body}>
            <Body body={BodyComponent}/>
        </BodyContext.Provider>
        </>
    );
}

export default App