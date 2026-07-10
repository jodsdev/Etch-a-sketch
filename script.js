const container = document.getElementById("container");
const resizeBtn = document.querySelector("#resizeBtn");
const resetBtn = document.querySelector("#resetBtn");
const listButtons = document.querySelectorAll(".buttons");

let currentMode = "White";

listButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        currentMode = event.target.id
        console.log(currentMode + "Button has been clicked!")
    })
})

let getRandomColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`
}

function newGrid(size) {
    container.innerHTML = "";

    const squareSize = container.clientWidth / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");

        square.style.flexBasis = `${100 / size}%`;
        square.style.height = `${squareSize}px`

        square.addEventListener("mouseover", () => {
            if(currentMode === "colorBlack"){
                square.style.backgroundColor = "Black";
            } else if(currentMode === "eraserBtn") {
                square.style.backgroundColor = "White";
            } else if(currentMode === "colorBlue") {
                square.style.backgroundColor = "Blue";
            } else if(currentMode === "randomColor") {
                square.style.backgroundColor = getRandomColor();
            } else {
                square.style.backgroundColor = "White";
            }
        })

        container.appendChild(square);
    }
}

resetBtn.addEventListener("click", () => {
    location.reload();
})

resizeBtn.addEventListener('click', () => {
    let userInput = prompt("Enter new number of squares per side", 100);
    console.log(userInput);
        
    if(userInput >  0 && userInput < 101) {
        console.log("We are going to make a grid of " + userInput + " divs");
        newGrid(userInput);
    }else {
            console.log("You chose " + userInput + " and unfortunately that is too big. Please enter a value between 1 and 100.");
    }
})

newGrid(16);