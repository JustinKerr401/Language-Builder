

// Pass in a foreign key, and get the ID of that key
export async function keyToId(collection, field, keyValue, language){
    let query = `/id?collection=${collection}&filter=${field}:${keyValue}`
    query = language !== undefined ? query + `,language:${language}` : query
    console.log("keyToId: ", collection, field, keyValue, "\n", query)
    const pull = await fetch(query)
    if (!pull.ok) return ""
    const idReturn = await pull.json()
    return idReturn[0]._id
}

// Pass in an ID, and get the name of that id
export async function idToKey(collection, field, id){
    console.log("idToKey: ", collection, field, id)
    const pull = await fetch(`/data?collection=${collection}&fields=${field}&filter=_id:${id}`)
    if (!pull.ok) return ""
    const keyReturn = await pull.json()
    console.log(keyReturn)
    return keyReturn[0][field]
}

// If inputting a foreign key, change the value to the key's ID
export async function valueChecker(collection, field, value) {
    console.log("valueChecker: ", collection, field, value)
    const foreignKeys = {
        graphemes: ["phonemes"],
        morphemes: ["ancestral_morpheme"],
        words: ["morphemes"]
    };

    if (foreignKeys[collection]?.includes(field)) {
        return await keyToId(collection, collection.slice(0, -1), value);
    }

    return value;
}

export async function idChecker(collection, field, value){
    console.log("valueChecker: ", collection, field, value)
    const foreignKeys = {
        graphemes: ["phonemes"],
        morphemes: ["ancestral_morpheme"],
        words: ["morphemes"]
    };

    if (foreignKeys[collection]?.includes(field)) {
        return await idToKey(collection, collection.slice(0, -1), value)
    }

    return value;
}

export default {
    keyToId,
    idToKey,
    valueChecker,
    idChecker
}