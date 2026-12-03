// Initialize game values
let choices = 3;

function getComputerChoice() {
    let computerChoice = Math.random() * choices;

    // Check to see if the computer's choice is rock, paper, or scissors
    if (computerChoice === 1) {
        return "Rock"
    } else if (computerChoice === 2) {
        return "Paper"
    } else {
        return "Scissors"
    }
}