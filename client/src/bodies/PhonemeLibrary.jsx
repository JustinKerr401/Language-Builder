
import React, { useContext } from 'react'
import { BodyContext } from '../App'

function PhonemeLibrary(){
    return (
        <>
        <h1>This is the {useContext(BodyContext)}</h1>
        </>
    )
}

export default PhonemeLibrary