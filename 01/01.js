// Calls the ID set in the html.
let cookieButton = document.getElementById("cookieButton")
let cookieDisplay = document.getElementById("cookieDisplay")

let upgradeClicker = document.getElementById("upgradeClicker")
let autoClicker = document.getElementById("autoClicker")

let cookies = 0
let multiplier = 1
let multiplierCost = 25

let autoClickers = 0 
let autoClickerCost = 15

function displayCookiesAmount(){
    cookieDisplay.innerText = "You have "+Math.round(cookies*10)/10+" cookies."
}

function rand(range) {
    var randomNumber = Math.random()*range; 
    return randomNumber
}

console.log(rand(-10,10));

// Cookie Button is listening for a click, and then will call a function.
cookieButton.addEventListener('click', function(){
    cookies+=multiplier
    displayCookiesAmount()
})
 
upgradeClicker.addEventListener('click', function(){
    if (cookies>=multiplierCost){
        cookies-=multiplierCost
        multiplierCost*=1.3
        multiplier++
        displayCookiesAmount()
        upgradeClicker.innerText = "Clicker Upgrade: "+Math.round(multiplierCost*10)/10+" cookies"
    }
})

autoClicker.addEventListener('click', function(){
    if (cookies>=autoClickerCost){
        cookies-=autoClickerCost
        autoClickerCost*=1.2
        autoClickers++
        displayCookiesAmount()
        autoClicker.innerText = "Auto Clicker Upgrade: "+Math.round(autoClickerCost*10)/10+" cookies"
    }
})

setInterval(function(){
    cookies+=autoClickers*0.1
    displayCookiesAmount()
}, 1000/6) //How many miliseconds does this execute?


// Javascript Basics

    // VARIABLES
// Can not use a reserved keyword as a variable name.
// Should be meaningful labels.
// Does not start with number.
// No space or hypen.
// Case sensitive.

let firstName = 'Stephen';
let FirstName = 'Chung';

console.log(firstName, FirstName);

    //CONSTANT
const interestRate = 0.3;
console.log(interestRate);

    //PRIMITVES
let lison = 'Cloud'; //String Literal
let age = 30; //Number Literal
let isApproved = true; //Boolean Literal, either true or false
let name = undefined;
let selectedColor = null; //To clear the value of a variable. For example, if a user is meant to select a choice, and they do not, then it may be set to null.

    //DYNAMIC TYPING
console.log(typeof age);

    //OBJECTS
let fruit = {
    type: 'Lemon',
    color: 'Yellow',
};

// Dot Notation: Shorter and more concise.
fruit.type = 'Banana'

//Bracket Notation: More dynamic.
let selection = 'type';
fruit['selection'] = 'Kiwi';

console.log(fruit.type);

    //ARRAYS
let selectedCats = ['Henry', 'Shinji'];
console.log(selectedCats[1], selectedCats.length);

    //FUNCTIONS
    //Remember, the default value is undefined.
function greet(name, lastName) {
    console.log('Yo ' + name + ' ' + lastName);
}

//Initalize the function. Greet() has 'Coco' for the name, so it expresses Coco in the console. Either performs a function or calculates a value.
greet('Coco', 'Arkco');
greet('Agott', 'Arklaum');
greet('Asya', 'Subina');


function square(number) {
    // Tells the function to return the value back into console.
    return number * number;
}

//Calls function, and then passes the value into the function.
console.log(square(2));

// ctx.beginPath();
// ctx.font = "40px sans-serif";
// ctx.textAlign = "center";
// ctx.fillStyle = "red";
// ctx.fillText("Hello world", cw/2, ch/2);

// //move the text to the top right
// ctx.beginPath();
// ctx.font = "80px serif";
// ctx.fillStyle = "purple";
// ctx.fillText("Sup", cw-65, 65);

// // draw a circle/square in the bottom left
// ctx.beginPath();
// ctx.rect(50, ch-150, 100, 100);
// ctx.fillStyle = "blue";
// ctx.fill();
// ctx.strokeStyle = "purple";
// ctx.stroke();