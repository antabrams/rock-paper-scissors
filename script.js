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

// The variables play different rounds so they aren't all the same

let humanSelection1 = getHumanChoice();
let computerSelection1 = getComputerChoice();

let humanSelection2 = getHumanChoice();
let computerSelection2 = getComputerChoice();

let humanSelection3 = getHumanChoice();
let computerSelection3 = getComputerChoice();

let humanSelection4 = getHumanChoice();
let computerSelection4 = getComputerChoice();

let humanSelection5 = getHumanChoice();
let computerSelection5 = getComputerChoice();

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
    // Starting 5 rounds
    playRound(humanSelection1, computerSelection1);
    playRound(humanSelection2, computerSelection2);
    playRound(humanSelection3, computerSelection3);
    playRound(humanSelection4, computerSelection4);
    playRound(humanSelection5, computerSelection5);
}


// Set up the game
playGame();