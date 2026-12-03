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
    let lowercaseWord = humanChoice.split();
    let firstLetter = lowercaseWord[0].toUpperCase();
    let newHumanChoice = lowercaseWord.replace(lowercaseWord[0], firstLetter)
}