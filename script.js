// Initialize game values
let choices = 3;

function getComputerChoice() {
    let computerChoice = Math.random() * choices;

    // Check to see if the computer's choice is rock, paper, or scissors
    if (computerChoice === 1) {
        return "Rock";
    } else if (computerChoice === 2) {
        return "Paper";
    } else {
        return "Scissors";
    }
}

function getHumanChoice() {
    // Get the choice from the player
    let humanChoice = prompt("Please enter your choice, you must enter 'rock', 'paper', or 'scissors'");

    // Convert into a value the conditional can use
    let firstLetter = humanChoice[0].toUpperCase();
    let newHumanChoice = humanChoice.replace(humanChoice[0], firstLetter);
    console.log(newHumanChoice)

    // Check if the human entered rock, paper, scissors
    if (newHumanChoice === "Rock") {
        return "Rock";
    }
    if (newHumanChoice === "Paper") {
        return "Paper";
    }
    if (newHumanChoice === "Scissors") {
        return "Scissors";
    }
}

let humanSelection = getHumanChoice();
let computerSelection = getComputerChoice();