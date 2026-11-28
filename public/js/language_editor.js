// Import utils
import utils from "./utils.js"

    // DOM elements
// menu
const languageSelector = document.getElementById("languageSelector")
// phoneme section
const languagePhonemeListHeader = document.getElementById("languagePhonemeListHeader")
const languagePhonemeList = document.getElementById("languagePhonemeList")
const phonemeSelector = document.getElementById("phonemeSelector")
// others section
const othersEditor = document.getElementById("othersEditor")

// Referencing variables
let languageId = ""
let id = ""

// Startup functions
getLanguages()

// Make functions available for onclick
window.submitPhonemesEditor = submitPhonemesEditor

// Make selectors fancy
$("#languageSelector").select2()
$("#phonemeSelector").select2()

// ------------------------------ Event Listeners ------------------------------

// Unselect all switches if choosing an option in the language selector
$("#languageSelector").on("change", async function () {
    // Uncheck all switchElements
    switchInputs.forEach(turnOff => {
        turnOff.checked = false
    })
    document.getElementById(`phonemesEditor`).style.display = "none"
    othersEditor.style.display = "none"
    // Set languageId
    languageId = await utils.keyToId("language", languageSelector.value)
})

// Set function for every language editor switch
const switchInputs = document.querySelectorAll("#switches .switch input")
switchInputs.forEach(switchElement => {
    switchElement.addEventListener("change", () => {
        // Hide all sections
        document.querySelectorAll(".editSection").forEach(givenSection => {
            givenSection.style.display = "none"
        })
        let on = switchElement.checked
        // Uncheck all switchElements
        switchInputs.forEach(turnOff => {
            turnOff.checked = false
        })
        // Check if a language is chosen
        if (languageSelector.value == ""){
            window.alert("Choose a language before editing")
        }// Keep on this one if needed
        else if (on) {
            switchElement.checked = true
            // Trigger the proper buildEditor()
            buildEditor(switchElement.parentElement.previousElementSibling.previousElementSibling.previousElementSibling.textContent.toLowerCase())
        }
    })
})

// See if in the phoneme editor, if a new phoneme was chosen
$("#phonemeSelector").on("change", () => {
    if (phonemeSelector.value !== ""){
        // Check if phoneme is already in list
        const exists = [...document.querySelectorAll("#languagePhonemeList p")]
            .some(p => p.textContent.trim() === phonemeSelector.value)
        // Only add if exists is false
        if (!exists) {
            addPhonemeToList(phonemeSelector.value)
        }
    }
})

// ------------------------------ Setup functions ------------------------------

async function getLanguages(){
    const pull = await fetch(`/data?collection=languages&fields=language`)
    if (!pull.ok) throw new Error("Couldn't get languages")
    const languages = await pull.json()
    languages.forEach(language => {
        const option = document.createElement("option")
        option.value = language.language
        option.textContent = language.language
        languageSelector.appendChild(option)
    })
}

async function buildEditor(collection){
    id = ""
    // Set up the section differently depending on setting
    switch(collection){
        // Editing phonemes
        case "phonemes":
            document.getElementById(`phonemesEditor`).style.display = "flex"
            // Pull all phonemes from database
            let pull = await fetch(`/data?collection=phonemes&fields=phoneme`)
            if (!pull.ok) throw new Error("Couldn't fetch phonemes from database")
            const phonemes = await pull.json()
            // Pull all phonemes stored for language
            pull = await fetch(`/data?collection=languages&fields=phonemes&filter=language:${languageSelector.value}`)
            if (!pull.ok) throw new Error("Couldn't fetch langauge's phonemes")
            const languagePhonemes = await pull.json()
                // Something to show all the current phonemes in the language
                // Something to add a phoneme (don't if phoneme is already listed)
                // A submit button
            // Set header text
            languagePhonemeListHeader.textContent = `${languageSelector.value} phonemes`
            // Fill languagePhonemeList
            languagePhonemeList.innerHTML = ""
            languagePhonemes[0].phonemes.forEach(phoneme => {
                addPhonemeToList(phoneme)
            })
            // Fill phoneme selector with options
            phonemeSelector.innerHTML = "<option></option>"
            phonemes.forEach(phonemeOb => {
                const option = document.createElement("option")
                option.value = phonemeOb.phoneme
                option.textContent = phonemeOb.phoneme
                phonemeSelector.appendChild(option)
            })
            break
        // Editing anything else
        default:
            // Set section + header
            othersEditor.innerHTML = `
            <h1 id="othersEditorHeader">${languageSelector.value} ${collection}</h1>
            `
            othersEditor.style.display = "grid"
            // Create a select element for graphemes, morphemes, and words
            if (collection == "graphemes" || collection == "morphemes" || collection == "words") {
                // Get elements
                const elementPull = await fetch(`/data?collection=${collection}&filter=language:${languageId}`)
                if (!elementPull) throw new Error ("Failed to fetch elements")
                const elementsPulled = await elementPull.json()
                const sortKey = collection.slice(0, -1)
                elementsPulled.sort((a, b) => {
                    return a[sortKey].localeCompare(
                        b[sortKey]
                    );
                })
                // Get useful string
                const attribute = document.getElementById("othersEditorHeader").textContent.split(" ").at(-1).slice(0, -1)
                // Build select element
                    // Holding div
                const div = document.createElement("div")
                div.style.gridColumn = "1 / -1"
                othersEditor.appendChild(div)
                    // Select element
                const elementSelector = document.createElement("select")
                elementSelector.id = "elementSelector"
                elementSelector.style.height = "70px"
                elementSelector.style.width = "100%"
                elementSelector.innerHTML = `<option> -- Select a ${attribute.toUpperCase()} you want to edit -- </option>`
                div.appendChild(elementSelector)
                $("#elementSelector").select2()
                // Fill select element
                elementsPulled.forEach(element => {
                    const option = document.createElement("option")
                    option.textContent = element[attribute]
                    option.textContent = element[attribute]
                    elementSelector.appendChild(option)
                })
                // Set event listener to fill section with data
                $("#elementSelector").on("change", async function () {
                    // If choosing a valid option, fill the section. Otherwise, clear it
                    console.log(this.value.startsWith("-- Select"), this.value)
                    if (this.value.startsWith("-- Select")) {
                        console.log("CLICKING THE VOID OPTION!!")
                        id = ""
                        await buildEditor(collection)
                    } else {
                        await fillSection(`${attribute}s`, languageSelector.value, elementSelector.value)
                    }
                });
            }
            // Get schema for collection to build properly
            let request = await fetch(`/getSchema?collection=${collection}`)
            if (!request.ok) throw new Error (`Failed to retrieve schema for ${collection}`)
            const schema = await request.json()
            const keys = Object.keys(schema)
            const values = Object.values(schema)
            // Iterate over each key-value pair to add an input
            for (let index=0; index<keys.length; index++){
                if (keys[index] == "language") continue
                // Add an input properly depending on datatype
                switch (values[index].type){
                    case "String":
                        // Input
                        if (values[index].enum == null){
                            const label = document.createElement("h2")
                            label.textContent = `${keys[index]}:`
                            const input = document.createElement("input")
                            input.placeholder = `Enter the ${keys[index]}`
                            othersEditor.appendChild(label)
                            othersEditor.appendChild(input)
                        } // Select
                        else {
                            const label = document.createElement("h2")
                            label.textContent = `${keys[index]}:`
                            const input = document.createElement("select")
                            values[index].enum.forEach(variant => {
                                const option = document.createElement("option")
                                option.textContent = variant
                                option.value = variant
                                input.appendChild(option)
                            })
                            othersEditor.appendChild(label)
                            othersEditor.appendChild(input)
                        }
                        break
                    case "Array":
                        const div = document.createElement("div")
                        div.classList.add("multipleInputs")
                        const header = document.createElement("h2")
                        header.textContent = `${keys[index]}:`
                        header.classList.add("arrayInputs")
                        const button = document.createElement("button")
                        button.textContent = `+ another ${keys[index]}`
                        button.onclick = () => addOption(keys[index], button);
                        button.style.gridColumn = "1 / -1"
                        othersEditor.appendChild(div)
                        div.appendChild(header)
                        div.appendChild(button)
                        addOption(keys[index], button)
                        break
                }
            }
            // Add submit button
            const submitButton = document.createElement("button")
            submitButton.textContent = "Submit"
            submitButton.style.gridColumn = "1 / -1"
            submitButton.style.fontSize = "1.5rem"
            submitButton.style.marginTop = "20px"
            submitButton.onclick = () => submitOthersSection(collection)
            othersEditor.appendChild(submitButton)
            break
    }
    // Trigger fillSection if needed
    if (collection == "phonotactics" || collection == "orthography") {
        await fillSection(document.getElementById("othersEditorHeader").textContent.split(" ").at(-1), languageSelector.value)
    } 
}

async function fillSection(collection, language, key){
    // Build proper query string (add final filter if necessary)
    const primary = `/data?collection=${collection}&filter=language:${languageId}`
    const keyString = key == undefined ? "" : `,${collection.slice(0, -1)}:${key}`
    const queryString = primary + keyString
    // Pull from database
    let pull = await fetch(queryString)
    if (!pull.ok) throw new Error ("Couldn't get data to fill section")
    const data = await pull.json()
    // Note the id of the document
    const finder = collection.slice(0, -1)
    console.log(finder, data[0][finder], languageId)
    id = await utils.keyToId(finder, data[0][finder], languageId)
    // Iterate over each key-value pair to fill the section
    const keysValues = Object.entries(data[0])
    for (let index = 0; index<keysValues.length; index++){
        // Get all possible attributes and then match the current key to the correct one
        document.querySelectorAll("#othersEditor h2").forEach(attributeHeader => {
            // Detect matching key
            if (attributeHeader.textContent.slice(0, -1) == keysValues[index][0]){
                // Insert differently depending on datatype
                    // String case
                if (typeof keysValues[index][1] === "string"){
                    attributeHeader.nextElementSibling.value = keysValues[index][1]
                }   // Array case
                else {
                    // Firstly, remove placeholder value (but store reference to "add" button first!)
                    const addOptionButton = attributeHeader.nextElementSibling.nextElementSibling.nextElementSibling
                    removeOption(addOptionButton.previousElementSibling)
                    // Add an option for value
                    keysValues[index][1].forEach(value => {
                        addOption("none", addOptionButton, value)
                    })
                }
            }
        })
    }
}

function addOption(placeholder, reference, value){
    // Set input
    const input = document.createElement("input")
    input.placeholder = `Input a ${placeholder}`
    if (value !== undefined) input.value = value
    // Set delete button
    const button = document.createElement("button")
    button.onclick = () => removeOption(button);
    button.textContent = "x"
    button.classList.add("deleteButton")
    // append
    reference.parentElement.insertBefore(input, reference)
    reference.parentElement.insertBefore(button, reference)
}

// Delete an option in a multi-input field
function removeOption(button){
    button.previousElementSibling.remove()
    button.remove()
}

function addPhonemeToList(value){
    const display = document.createElement("p")
    display.textContent = value
    const button = document.createElement("button")
    button.textContent = "x"
    button.onclick = () => removeOption(button)
    languagePhonemeList.appendChild(display)
    languagePhonemeList.appendChild(button)
}

// ------------------------------ Saving functions ------------------------------

async function submitPhonemesEditor(){
    
    try {
        // Get list of phonemes
        let phonemes = []
        document.querySelectorAll("#languagePhonemeList p").forEach(phoneme => {
            phonemes.push(phoneme.textContent)
        })
        phonemes.sort()
        // Get language
        const language = languagePhonemeListHeader.textContent.split(" ").slice(0, -1).join(" ")
        // Build object
        const jsonExport = {
            language: language,
            phonemes: phonemes
        }
        // Save to database
        const response = await fetch(`/save?languages`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(jsonExport)
        })

        const result = await response.json()

        if (response.ok) {
            console.log(`${languagePhonemeListHeader.textContent.split(" ").slice(0, -1).join(" ")} saved:`, result);

            alert(`${languagePhonemeListHeader.textContent.split(" ").slice(0, -1).join(" ")} saved successfully!`);
            window.location.reload();
        } else {
            console.error("Error:", result);

            alert(`Failed to save ${languagePhonemeListHeader.textContent.split(" ").slice(0, -1).join(" ")}'s phonemes`);
        }
    } catch (error){
        console.error("Request failed:", error)
        alert("Error: ", error)
    }

    


}

async function submitOthersSection(collection){
    try {
        // Set up object
        const jsonExport = {
            language: languageId
        }
        // Iterate over all the headers (fields) in othersEditor
        for (const attribute of document.querySelectorAll("#othersEditor h2")) {
            // Operate differently depending on # of inputs
            const header = attribute.textContent.slice(0, -1)
            switch (attribute.classList.contains("arrayInputs")){
                // Case of multiple inputs
                case true:
                    let input = attribute.nextElementSibling
                    let toAddArray = []
                    while (input.tagName === "INPUT"){
                        // Check if value needs to be converted to id
                        const inputValue = await utils.valueChecker(collection, header, input.value)
                        toAddArray.push(inputValue)
                        input = input.nextElementSibling.nextElementSibling
                    }
                    jsonExport[header] = toAddArray
                    break
                // Case of one input
                case false:
                    // Check if value needs to be converted to id
                    const inputValue2 = await utils.valueChecker(collection, header, attribute.nextElementSibling.value)
                    jsonExport[header] = inputValue2
                    break
            }
        }

        // Set ID field if present
        if (id !== "") jsonExport._id = id
        console.log(jsonExport)

        // Save to database
        const response = await fetch(`/save?${collection}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(jsonExport)
        })

        const result = await response.json()

        if (response.ok) {
            console.log(`${document.getElementById("othersEditorHeader").textContent.slice(0, -1)} saved:`, result);

            alert(`${document.getElementById("othersEditorHeader").textContent.slice(0, -1)} saved successfully!`);
            //window.location.reload();
        } else {
            console.error("Error:", result);

            alert(`Failed to save ${document.getElementById("othersEditorHeader").textContent.slice(0, -1)}`);
        }
    } catch (error) {
        console.error("Request failed:", error)
        alert("Error: ", error)
    }
    
}