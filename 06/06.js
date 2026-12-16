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

let inputs = [
        ["photosynthesis",
        "what is photosynthesis",
        "what is photosynthesis?",
        "explain photosynthesis",
        "explain photosynthesis."]
    ,
        ["what causes headaches",
        "causes of headaches"]
    ,
]

const linkString = [
    '<a href="https://en.wikipedia.org/wiki/Photosynthesis" id="textboardLink" target="_blank">Source: Wikipedia</a>',
    '<a href="https://ssec.si.edu/stemvisions-blog/what-photosynthesis" id="textboardLink" target="_blank">Source: Smithsonian Education Center</a>',

    '<a href="https://education.nationalgeographic.org/resource/photosynthesis/" id="textboardLink" target="_blank">"Photosynthesis" by National Geographic</a>',
    '<a href="https://www.youtube.com/watch?v=CMiPYHNNg28" id="textboardLink" target="_blank">"Photosynthesis" by Amoeba Sisters</a>',
    '<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5264509/" id="textboardLink" target="_blank">"Photosynthesis" by Matthew P Johnson</a>',
]

const responses = [
    `Photosynthesis is the process in which autotrophic organisms, such as plants, convert sunlight into energy through an internal chemical reaction.<br>
    
    ${linkString[0]}<br><br>
    
    The formula for photosynthesis is 6CO2 + 6H2O + Light energy = C6H12O6 + 6O2. <br><br>C6H12O6 is the chemical formula for glucose, which is the main source of energy for such organisms.<br>
    
    ${linkString[1]}<br><br>

    For more information, consider accessing the following resources:<br>
    ${linkString[2]}<br>
    ${linkString[3]}<br>
    ${linkString[4]}<br>

    
    `, //what is photosynthesis?

    `headache response` //what causes headaches?
]

const miscResponse = "There are no available results for your query. Please try rewording your query, or find relevant external sources." //if the user response does not match any presets, display this

function updateQuery(input){
    query.innerText = input
}

function updateResults(input){
    results.innerHTML = input
}

function submitQuery(){
    let userText = textEntryInput.value;
    updateQuery(userText)
}

function closeInterface(){
    overlay.remove()
    initialWarning.remove()
}

function update(){
    submitQuery();

    if (inputs[0].includes(textEntryInput.value.toLowerCase())){
        updateResults(responses[0])
    }
    
    else if (inputs[1].includes(textEntryInput.value.toLowerCase())){
        updateResults(responses[1])

    } else
        updateResults(miscResponse)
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