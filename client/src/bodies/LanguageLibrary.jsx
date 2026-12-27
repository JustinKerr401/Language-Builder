
import React, { useContext } from 'react'
import { BodyContext } from '../App'

function LanguageLibrary(){
    return (
        <>
        <h1>This is the {useContext(BodyContext)}</h1>
        </>
    )
}


export default LanguageLibrary