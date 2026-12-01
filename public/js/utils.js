

// Pass in a foreign key, and get the ID of that key
export async function keyToId(collection, field, keyValue, language){
    if (keyValue == "") return ""
    let query = `/id?collection=${collection}&filter=${field}:${keyValue}`
    query = language !== undefined ? query + `,language:${language}` : query
    //console.log("keyToId: ", collection, field, keyValue, "\n", query)
    const pull = await fetch(query)
    if (!pull.ok) return ""
    const idReturn = await pull.json()
    return idReturn[0]._id
}

// Pass in an ID, and get the name of that id
export async function idToKey(collection, id, field){
    if (id == "") return ""
    let query = `/data?collection=${collection}`
    query = field !== undefined ? query + `&fields=${field}` : query
    query = query + `&filter=_id:${id}`
    //console.log("idToKey: ", collection, id, field, "\n", query)
    const pull = await fetch(query)
    if (!pull.ok) return ""
    const keyReturn = await pull.json()
    return keyReturn[0][field]
}

// If inputting a foreign key, change the value to the key's ID
export async function valueChecker(collection, field, value) {
    //console.log("valueChecker: ", collection, field, value)

    if (collection == "graphemes" && field == "phonemes") return await keyToId("phonemes", "phoneme", value)
    else if (collection == "graphemes" && field == "language") return await keyToId("languages", "language", value)
    else if (collection == "morphemes" && field == "ancestral_morpheme") return await keyToId("morphemes", "morpheme", value)
    else if (collection == "words" && field == "morphemes") return await keyToId("morphemes", "morpheme", value)

    return value;
}

// If inputting an id, change the value to a foreign key
export async function idChecker(collection, field, value){
    //console.log("idChecker: ", collection, field, value)

    if (collection == "languages" && field == "parent") return await idToKey("languages", value, "language")
    else if (collection == "phonotactics" && field == "language") return await idToKey("languages", value, "language")
    else if (collection == "orthography" && field == "language") return await idToKey("languages", value, "language")
    else if (collection == "graphemes" && field == "phonemes") return await idToKey("phonemes", value, "phoneme")
    else if (collection == "graphemes" && field == "language") return await idToKey("languages", value, "language")
    else if (collection == "morphemes" && field == "ancestral_morpheme") return await idToKey("morphemes", value, "morpheme")
    else if (collection == "morphemes" && field == "language") return await idToKey("languages", value, "language")
    else if (collection == "words" && field == "morphemes") return await idToKey("morphemes", value, "morpheme")
    else if (collection == "words" && field == "language") return await idToKey("languages", value, "language")

    return value;
}

export default {
    keyToId,
    idToKey,
    valueChecker,
    idChecker
}