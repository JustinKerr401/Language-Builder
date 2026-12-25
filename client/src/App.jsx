import { Routes, Route } from 'react-router';

import Dashboard from './pages/Dashboard.jsx';
import PhonemeLibrary from './pages/PhonemeLibrary.jsx';
import LanguageLibrary from './pages/LanguageLibrary.jsx';
import WordGenerator from './pages/WordGenerator.jsx';
import Dictionary from './pages/Dictionary.jsx';

import './index.css'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />}/>
            <Route path="/Dashboard" element={<Dashboard />}/>
            <Route path="/Phoneme Library" element={<PhonemeLibrary />}/>
            <Route path="/Language Library" element={<LanguageLibrary />}/>
            <Route path="/Word Generator" element={<WordGenerator />}/>
            <Route path="/Dictionary" element={<Dictionary />}/>
        </Routes>
    );
}

export default App