let darkMode = localStorage.getItem('darkMode')
const themeChange = document.getElementById('themeChange')

let textEntryInput = document.getElementById('textEntryInput')
let textEntrySubmit = document.getElementById('textEntrySubmit')

let query = document.getElementById('query')
let results = document.getElementById('results')
let userText = textEntryInput.value;

function updateQuery(input){
    query.innerText = input
}

function updateResults(input){
    results.innerText = input
}

function update(){
    submitQuery();
    updateResults("Placeholder")
}

function submitQuery(){
    let userText = textEntryInput.value;
    updateQuery(userText)
}

textEntrySubmit.addEventListener("click", update)

textEntryInput.addEventListener("keydown", function(){
    if (event.key === "Enter"){
    update()
    }
})





console.log(userText)


const enableDarkMode = () => {
    document.body.classList.add('darkMode')
    localStorage.setItem('darkMode', 'active')
    darkMode = 'active'
}

const disableDarkMode = () => {
    document.body.classList.remove('darkMode')
    localStorage.setItem('darkMode', null)
    darkMode = null
}

if(darkMode === "active") enableDarkMode()

themeChange.addEventListener("click", () => {
    if(darkMode !== "active"){
        enableDarkMode()
    }else {
        disableDarkMode()
    }
})