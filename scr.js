const letters = "abcdefghijklmnopqrstuvwxyz";


let lettersArray = Array.from(letters);
let lettersContainer = document.querySelector(".letters");


lettersArray.forEach((letter) => {
let span = document.createElement("span");
let theLetter = document.createTextNode(letter);
span.appendChild(theLetter);
span.className = "letter-box";
lettersContainer.appendChild(span);
});


const words = {
programming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
movies: ["prestige", "inception", "parasite", "interstellar", "whiplash", "memento", "coco", "up"],
people: ["albert einstein", "hitchcock", "alexander", "cleopatra", "mahatma ghandi"],
countries: ["syria", "palestine", "yemen", "egypt", "bahrain", "qatar"]
};


let allKeys = Object.keys(words);
let randomPropName = allKeys[Math.floor(Math.random() * allKeys.length)];
let randomPropValue = words[randomPropName];
let randomPropValueValue = randomPropValue[Math.floor(Math.random() * randomPropValue.length)];


document.querySelector(".game-info .category span").innerHTML = randomPropName;


let lettersGuessContainer = document.querySelector(".letters-guess");
let lettersAndSpace = Array.from(randomPropValueValue);


lettersAndSpace.forEach((letter) => {
let emptySpan = document.createElement("span");
if (letter === " ") {
emptySpan.className = "with-space";
}
lettersGuessContainer.appendChild(emptySpan);
});

//select Gueses spans

let guessSpans = document.querySelectorAll(".letters-guess span");

// Set Wrong Attempts
let wrongAttempts = 0;

// Select The Draw Element
let theDraw = document.querySelector(".hangman-draw");


//Handle Clicking  on Letters
document.addEventListener("click", (e) => {

    // Set The status
let theStatus = false;

if (e.target.classList.contains("letter-box")) {
e.target.classList.add("clicked");

//Get clicked Letter
let theClickedLetter = e.target.innerHTML.toLowerCase();

//choosen word

let theChosenWord = Array.from(randomPropValueValue.toLowerCase());

//console.log(lettersAndSpace);
theChosenWord.forEach((wordLetter,wordIndex) => {
 
    if(theClickedLetter == wordLetter) {
         //set the Status the correct
           theStatus = true;
        // Loop on Guesses Spans
        guessSpans.forEach((span, spanIndex) => {
            if(wordIndex === spanIndex) {

                span.innerHTML = theClickedLetter;
            }
        });
         
    }
});

//Outside Loop

// if Letters Wrong
if(theStatus !== true){
    //increase The Wrong Attempts
    wrongAttempts++;
    //add class wrong on the draw element
    theDraw.classList.add(`wrong-${wrongAttempts}`);

    // Play Fail sound
    document.getElementById("fail").play();
    if(wrongAttempts === 8){
        endGame();
        lettersContainer.classList.add("finished");
    }

}else{
     // Play Sucess sound
    document.getElementById("sucess").play();
}

}

});

//End Game
function endGame(){
    // Create pope Div
    let div = document.createElement("div");
     // Create Text
    let divText = document.createTextNode(` Game Over, The Word Is ${randomPropValueValue}`);
     // Append Text TO Div
    div.appendChild(divText);
     // Add Class On Div
    div.className = 'pope';
     //Append To The Body
    document.body.appendChild(div);
     


} 