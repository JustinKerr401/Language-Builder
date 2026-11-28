

// Pass in a language name, and get the ID of that language
export async function keyToId(key, keyValue){
    const pull = await fetch(`/id?collection=${key+"s"}&filter=${key}:${keyValue}`)
    if (!pull.ok) return ""
    const idReturn = await pull.json()
    return idReturn[0]._id
}

// Pass in an ID, and get the key name
export async function idToKey(key, id){
    const pull = await fetch(`/data?collection=${key+"s"}&fields=${key}&filter=_id:${id}`)
    if (!pull.ok) return ""
    const keyReturn = await pull.json()
    return keyReturn[0][key]
}

export default {
    keyToId,
    idToKey
}