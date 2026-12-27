
import React, { useContext } from 'react'
import { BodyContext } from '../App'

function WordGenerator(){
    return (
        <>
        <h1>This is the {useContext(BodyContext)}</h1>
        </>
    )
}

export default WordGenerator