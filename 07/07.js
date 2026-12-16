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

let listDisplay = document.getElementById('listDisplay')
let closeButton = document.getElementById('closeButton')
let list = document.getElementById('list')
let container = document.getElementById('container')

let inputs = [
        ["photosynthesis", "what is photosynthesis", "what is photosynthesis?", "explain photosynthesis", "photosynthesis summary", "photosynthesis explanation", 
        ], //scientific explaination
        ["what causes headaches", "cause of headaches", "i have a headache", "my head hurts", "why does my head hurt", "headache",], //medical explanation
        ["what is this", "who are you", "hi", "hello", "hey", "how are you", "what are you", "introduce yourself","help"], //greetings/questioning
        ["can i talk to you about something", "im lonely", "im sad", "i want to talk to you", "can you listen to me", "mental health advice","help me","im not well","im not ok","i need help","where can i get help",], //mental health related
        ["javascript", "what's javascript", "javascript tutorial", "javascript easy", "javascript project ideas", "javascript html css", "how to make in javascript", "javascript coding", "js"], //coding related
]

const linkString = [
    '<a href="https://en.wikipedia.org/wiki/Photosynthesis" id="textboardLink" target="_blank">Source: Wikipedia</a>',
    '<a href="https://ssec.si.edu/stemvisions-blog/what-photosynthesis" id="textboardLink" target="_blank">Source: Smithsonian Education Center</a>',

    '<a href="https://education.nationalgeographic.org/resource/photosynthesis/" id="textboardLink" target="_blank">"Photosynthesis" by National Geographic</a>',
    '<a href="https://www.youtube.com/watch?v=CMiPYHNNg28" id="textboardLink" target="_blank">"Photosynthesis" by Amoeba Sisters</a>',
    '<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5264509/" id="textboardLink" target="_blank">"Photosynthesis" by Matthew P Johnson</a>',

    '<a href="https://my.clevelandclinic.org/health/diseases/9639-headaches" id="textboardLink" target="_blank">Source: Cleveland Clinic</a>',
    '<a href="https://my.clevelandclinic.org/health/diseases/9639-headaches" id="textboardLink" target="_blank">Source: Mayo Clinic</a>',

    '<a href="https://kidshelpphone.ca/" id="textboardLink" target="_blank">Kids Help Phone</a>',
    '<a href="https://yssn.ca" id="textboardLink" target="_blank">York Support Services Network</a>',
    '<a href="https://cmha.ca" id="textboardLink" target="_blank">Canadian Mental Health Association</a>',
    '<a href="https://hfcare.ca" id="textboardLink" target="_blank">HF Care</a>',

    '<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" id="textboardLink" target="_blank">Source: MDN</a>',
    '<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" id="textboardLink" target="_blank">WS Schools</a>',
    '<a href="https://web.dev/" id="textboardLink" target="_blank">web.dev</a>',
]

const responses = [
    `Photosynthesis is the process in which autotrophic organisms, such as plants, convert sunlight into energy through an internal chemical reaction.<br>
    ${linkString[0]}<br><br>
    The formula for photosynthesis is 6CO2 + 6H2O + Light energy = C6H12O6 + 6O2. <br><br>C6H12O6 is the chemical formula for glucose, which is the main source of energy for such organisms.<br>
    ${linkString[1]}<br><br>
    For more information, consider accessing the following resources:<br>
    ${linkString[2]}<br>
    ${linkString[3]}<br>
    ${linkString[4]}<br>`, //what is photosynthesis?

    `The main symptom of headaches is pain at the head or face. Headaches are common, though may occur for different reasons and at different levels of severity from person to person. There are two main types of headache:<br>
    ${linkString[5]}<br><br>
    Primary headache: Caused by dysfunction over over-activity, unrelated to underlying medical conditions.<br>
    Secondary headache: Caused by an underlying medical condition, being considered as a symptom of said condition. 
    ${linkString[6]}<br><br>
    Consider speaking to a licensed professional or family doctor if you are experiencing serious symptoms or for more information on your situation.`, //what causes headaches?

    `This is a program designed for information gathering through user inputs. Type in your desired query into the text field below, and a result will be computed if there are valid resources in this tool's database.<br><br>If you are unable to find the desired answer or solution to your query, consult external resources.<br><br>This limited functionality is purely for the purpose of this mockup: if such a tool were to be expanded on, a more dynamic and active response system would be in place that could respond to all queries.`, //user initiates a conversation

    `If you are experiencing mental health challenges, consider reaching out to the following resources:
    <br><br>${linkString[7]} (For Youth, 24/7)
    <br>1-800-668-6868<br>
    
    ${linkString[8]} (Mental Help Crisis, 24/7)
    <br>1-800-668-6868<br>

    ${linkString[9]}
    <br>905-853-5700<br>

    ${linkString[10]} (Counselling for Asian-Canadians)
    <br>416-493-4242<br><br>

    If these are not accessible to you, please specify a certain location for relevant resources.
    
    If you are in a state of crisis, please call 911 or visit an emergency room.<br><br>You are not alone.
    `, //mental health related
    `Javascript is a programming language primarily used for web development to add user to page interactivity. Javascript is not to be confused with the Java programming language, which have different syntax and use cases.<br>
    ${linkString[11]}

    <br><br>For general help in learning Javascript, consider the following resources:<br><br>

    ${linkString[12]} (provides tutorials and exercises for many programming languages, including Javascript)<br>
    ${linkString[13]} (provides in-depth lesson-styled tutorials)

    <br><br>For resources related to specific syntax in Javascript, update your search query.
    
    `, //what is javascript?
]

const miscResponse = "There are no available results for your query. Please try rewording your query, or find relevant external sources.<br><br>This limited functionality is purely for the purpose of this mockup: if such a tool were to be expanded on, a more dynamic and active response system would be in place that could respond to all queries." //if the user response does not match any presets, display this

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
    overlay.style.display = "none"
    initialWarning.remove()
}

function closeListDisplay(){
    listDisplay.style.display = "none"
    overlay.style.display = "none"
}

function openListDisplay(){
    listDisplay.style.display = "block"
    overlay.style.display = "block"
}

function update(){
    submitQuery();

    if (inputs[0].includes(textEntryInput.value.toLowerCase())){
        updateResults(responses[0])
    }
    
    else if (inputs[1].includes(textEntryInput.value.toLowerCase())){
        updateResults(responses[1])
    }

    else if (inputs[2].includes(textEntryInput.value.toLowerCase())){
    updateResults(responses[2])
    }

    else if (inputs[3].includes(textEntryInput.value.toLowerCase())){
    updateResults(responses[3])
    }

    else if (inputs[4].includes(textEntryInput.value.toLowerCase())){
    updateResults(responses[4])

    } else
        updateResults(miscResponse)
    }

listDisplay.style.display = "none"

closeButton.addEventListener("click", function(){
    closeListDisplay()
})

list.addEventListener("click", function(){
    openListDisplay()
    console.log("sup")
})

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