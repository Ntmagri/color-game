//=============================================================
// Helper functions, Arrow functions need to be declared before.
//=============================================================

const pickColor = () => {
    // Get random number between 0 and 5, inclusive
    const random = Math.floor(Math.random() * colors.length); //round down to integer
    // Return colors[random] from that random number.
    return colors[random];
};

const generateRandomColor = () => {
    //pick r, g, b values between 0 and 255.
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    // Return that, templates strings.
    return `rgb(${r}, ${g}, ${b})`
}


// 3 or 6 squares
const generateRandomColors = (num) => {
    //Make an array
    let output = [];
    //Add num random colors to array
    for (let i = 0; i < num; i++) {
        output.push(generateRandomColor())
    }
    //Return the array
    return output;
}

//Function to change the all box colors to the win color
//One argument it's gonna be the correct color. We call whenever we want it. 
//Loop from each of the square and change the color of it.
//Call it when we picked the correct color
const changeColors = (color) =>{
    squares.forEach((square) => {
        square.style.backgroundColor = color;
    })
}

const reset = () => {
    colors = generateRandomColors(numSquares);
    pickedColor = pickColor();
    resetButton.textContent = "New Colors";
    colorDisplay.textContent = pickedColor;
    for(let i = 0; i < squares.length; i++){
        if(colors[i]){
            squares[i].style.backgroundColor = colors[i];
        } else{
            squares[i].style.backgroundColor = "black";
        }
    }
    title.style.backgroundColor = "steelblue";
    message.textContent = "";
};

//=============================================================
// Init Variables 
//=============================================================

// State
let numSquares = 6;
//Choose winning color
let colors = generateRandomColors(numSquares);
let pickedColor = pickColor();

//Select elements
const squares = document.querySelectorAll(".square");
const colorDisplay = document.getElementById("colorDisplay");
const message = document.getElementById("message");
const title = document.querySelector("h1");
const resetButton = document.getElementById("resetButton");
const modeButtons = document.querySelectorAll(".mode");


//=============================================================
// Main
//=============================================================

// Main Function
function main(){
    //Update colorDisplay
    colorDisplay.textContent = pickedColor;

    // Event Listener to Button, Reset Colors Button
    resetButton.addEventListener("click", reset);

    // Mode Buttons (Easy and Hard Buttons)
    modeButtons.forEach((button) => {
        button.addEventListener("click", function(){
            modeButtons[0].classList.remove("selected");
            modeButtons[1].classList.remove("selected");
            this.classList.add("selected");
            if(this.textContent === "Easy"){
                numSquares = 3;
            } else{
                numSquares = 6;
            }
            reset();
        });
    });
    //Set up the squares colors
    for (let i = 0; i < squares.length; i++){
        squares[i].style.backgroundColor = colors[i];

        // Add Click Listeners
        squares[i].addEventListener("click", function(){
            //Get the color of the clicked Square
            const clickedColor = this.style.backgroundColor;
            //Compare that Color to pickedColor
            if(clickedColor === pickedColor){
                //If you clicked the right one.
                message.textContent = "Correct!"
                //Get the changeColors function and apply it. 
                changeColors(pickedColor);
                title.style.backgroundColor = pickedColor;
                // Change the reset button
                resetButton.textContent = "Play Again?";
            } else {
                //Fade out the incorrect color
                this.style.backgroundColor = "black";
                //If you clicked the wrong one.
                message.textContent = "Wrong Color"
            }   
        })
    };
};

main();