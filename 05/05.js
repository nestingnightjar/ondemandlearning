let darkMode = localStorage.getItem('darkMode')
const themeChange = document.getElementById('themeChange')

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

let textEntryInput = document.getElementById('textEntryInput')
let textEntrySubmit = document.getElementById('textEntrySubmit')

let query = document.getElementById('query')
let results = document.getElementById('results')
let userText = textEntryInput.value;

let check1 = document.getElementById('check1')
let check2 = document.getElementById('check2')
let proceed = document.getElementById('proceed')
let label1 = document.getElementById('label1')
let label2 = document.getElementById('label2')

let overlay = document.getElementById('overlay')
let initialWarning = document.getElementById('initialWarning')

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

function closeInterface(){
    overlay.remove()
    initialWarning.remove()
}

proceed.addEventListener("click", function(){
    if (check1.checked && check2.checked === true){
        closeInterface()
}})

label1.addEventListener("click", function(){
    check1.checked = !check1.checked
})

label2.addEventListener("click", function(){
    check2.checked = !check2.checked
})


textEntrySubmit.addEventListener("click", update)

textEntryInput.addEventListener("keydown", function(){
    if (event.key === "Enter"){
    update()
    }
})

if(darkMode === "active") enableDarkMode()

themeChange.addEventListener("click", () => {
    if(darkMode !== "active"){
        enableDarkMode()
    }else {
        disableDarkMode()
    }
})