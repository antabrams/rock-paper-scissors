// Initialize game values
let choices = 3;

function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * choices);

    // Check to see if the computer's choice is rock, paper, or scissors
    if (computerChoice === 1) {
        return "Rock"
    } else if (computerChoice === 2) {
        return "Paper"
    } else {
        return "Scissors"
    }
}

function getHumanChoice() {
    // Get the choice from the player
    let humanChoice = prompt("Please enter your choice, you must enter 'rock', 'paper', or 'scissors'");

    // Convert into a value the conditional can use
    let firstLetter = humanChoice[0].toUpperCase();
    let newHumanChoice = humanChoice.replace(humanChoice[0], firstLetter);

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

// Set up the game
function playGame() {
    // initialize scores
    let humanScore = 0;
    let computerScore = 0;

    // Plays a round
    function playRound(humanChoice, computerChoice) {
        // Check if user entered rock
        if (humanChoice === "Rock" && computerChoice === "Rock") {
            console.log("its a tie");
        }
        if (humanChoice === "Rock" && computerChoice === "Paper") {
            console.log("You lose, paper beats rock");
            computerScore++;
        }
        if (humanChoice === "Rock" && computerChoice === "Scissors") {
            console.log("You win, rock beats scissors");
            humanScore++;
        }
        // Check if user entered paper
        if (humanChoice === "Paper" && computerChoice === "Rock") {
            console.log("You win, paper beats rock");
            humanChoice++;
        }
        if (humanChoice === "Paper" && computerChoice === "Paper") {
            console.log("Its a tie");
        }
        if (humanChoice === "Paper" && computerChoice === "Scissors") {
            console.log('You lose, scissors beats paper');
            computerScore++;
        }
        // Check if user entered scissors
        if (humanChoice === "Scissors" && computerChoice === "Rock") {
            console.log("You lose, rock beats scissors");
            computerChoice++;
        }
        if (humanChoice === "Scissors" && computerChoice === "Paper") {
            console.log("You win, scissors beats paper");
            humanChoice++;
        }
        if (humanChoice === "Scissors" && computerChoice === "Scissors") {
            console.log("Its a tie");
        }

        if (humanScore > computerScore) {
            alert(`You win! Your score: ${humanScore}, Computer score: ${computerScore}`);
        } else {
            alert(`You lose... Your score: ${humanScore}, Computer Score: ${computerScore}`);
        }
    }
}


// Set up the game
playGame();


const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");