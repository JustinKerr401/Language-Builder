

// Pass in a foreign key, and get the ID of that key
export async function keyToId(key, keyValue, language){
    let query = `/id?collection=${key+"s"}&filter=${key}:${keyValue}`
    query = language !== undefined ? query + `,language:${language}` : query
    const pull = await fetch(query)
    if (!pull.ok) return ""
    const idReturn = await pull.json()
    return idReturn[0]._id
}

// Pass in an ID, and get the name of that id
export async function idToKey(key, id){
    const pull = await fetch(`/data?collection=${key+"s"}&fields=${key}&filter=_id:${id}`)
    if (!pull.ok) return ""
    const keyReturn = await pull.json()
    return keyReturn[0][key]
}

// If inputting a foreign key, change the value to the key's ID
export async function valueChecker(collection, header, value) {
    const foreignKeys = {
        graphemes: ["phonemes"],
        morphemes: ["ancestral_morpheme"],
        words: ["morphemes"]
    };

    if (foreignKeys[collection]?.includes(header)) {
        return await keyToId(header.slice(0, -1), value);
    }

    return value;
}

export async function idChecker(){
    
}

export default {
    keyToId,
    idToKey,
    valueChecker,
    idChecker
}