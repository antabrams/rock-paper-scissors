

// Get references to buttons
const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorButton = document.querySelector("#scissors");
const playAgain = document.querySelector('#play-again');
// Initialize game values
let choices = 3;
let totalHumanScore = 0;
let totalComputerScore = 0;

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



// Get human choice
let humanSelection = "" 

// Plays the game every time one of the buttons are pressed
rockButton.addEventListener("click", (e) => {
  let computerSelection = getComputerChoice();
  humanSelection = e.target.textContent;
  playRound(humanSelection, computerSelection);
  document.querySelector("#human-score").textContent = totalHumanScore;
  document.querySelector("#computer-score").textContent = totalComputerScore;
  document.querySelector(".human-choice").textContent = humanSelection;
  document.querySelector(".computer-choice").textContent = computerSelection;
  if (totalHumanScore === 5) {
    document.querySelector('.winner').textContent = '🎉YOU!🎉';
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorButton.disabled = true;
    }
    if (totalComputerScore === 5) {
        document.querySelector('.winner').textContent = '🎉COMPUTER!🎉';
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorButton.disabled = true;
    }
    if (totalHumanScore === 5 && totalComputerScore === 5) {
        document.querySelector('.winner').textContent = 'Nobody... its  a tie';
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorButton.disabled = true;
    }
})

paperButton.addEventListener("click", (e) => {
    let computerSelection = getComputerChoice();
    humanSelection = e.target.textContent;
    playRound(humanSelection, computerSelection);
    document.querySelector("#human-score").textContent = totalHumanScore;
    document.querySelector("#computer-score").textContent = totalComputerScore;
    document.querySelector(".human-choice").textContent = humanSelection;
    document.querySelector(".computer-choice").textContent = computerSelection;
    if (totalHumanScore === 5) {
        document.querySelector('.winner').textContent = '🎉YOU!🎉';
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorButton.disabled = true;
    }
    if (totalComputerScore === 5) {
        document.querySelector('.winner').textContent = '🎉COMPUTER!🎉';
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorButton.disabled = true;
    }
    if (totalHumanScore === 5 && totalComputerScore === 5) {
        document.querySelector('.winner').textContent = 'Nobody... its  a tie';
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorButton.disabled = true;
    }
})

scissorButton.addEventListener("click", (e) => {
    let computerSelection = getComputerChoice()
    humanSelection = e.target.textContent;
    playRound(humanSelection, computerSelection);
    document.querySelector("#human-score").textContent = totalHumanScore;
    document.querySelector("#computer-score").textContent = totalComputerScore;
    document.querySelector(".human-choice").textContent = humanSelection;
    document.querySelector(".computer-choice").textContent = computerSelection;
    if (totalHumanScore === 5) {
        document.querySelector('.winner').textContent = '🎉YOU!🎉';
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorButton.disabled = true;
    }
    if (totalComputerScore === 5) {
        document.querySelector('.winner').textContent = '🎉COMPUTER!🎉';
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorButton.disabled = true;
    }
    if (totalHumanScore === 5 && totalComputerScore === 5) {
        document.querySelector('.winner').textContent = 'Nobody... its  a tie';
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorButton.disabled = true;
    }
})

// functionality if the user hits play again
playAgain.addEventListener("click", (e) => {
    totalHumanScore = 0;
    totalComputerScore = 0;
    document.querySelector('.round-winner').textContent = '';
    document.querySelector('.winner').textContent = '';
    document.querySelector('.human-choice').textContent = '';
    document.querySelector('.computer-choice').textContent = '';
    document.querySelector('#human-score').textContent = 0;
    document.querySelector('#computer-score').textContent = 0;
    rockButton.disabled = false;
    paperButton.disabled = false;
    scissorButton.disabled = false;
})


function playRound(humanChoice, computerChoice) {
  let humanScore = 0;
  let computerScore = 0;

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
        if (humanChoice === "Paper" && computerChoice === "Rock") {
            console.log("You win, paper beats rock");
            humanScore++;
        }
        if (humanChoice === "Paper" && computerChoice === "Paper") {
            console.log("Its a tie");
        }
        if (humanChoice === "Paper" && computerChoice === "Scissors") {
            console.log('You lose, scissors beats paper');
            computerScore++;
        }
        if (humanChoice === "Scissors" && computerChoice === "Rock") {
            console.log("You lose, rock beats scissors");
            computerScore++;
        }
        if (humanChoice === "Scissors" && computerChoice === "Paper") {
            console.log("You win, scissors beats paper");
            humanScore++;
        }
        if (humanChoice === "Scissors" && computerChoice === "Scissors") {
            console.log("Its a tie");
        }

        if (humanScore > computerScore) {
            document.querySelector('.round-winner').textContent = 'You win this round!'
          totalHumanScore += humanScore
        } else if (humanScore === computerScore) {
          document.querySelector('.round-winner').textContent = 'Its a tie this round!'
        }
        else {
            document.querySelector('.round-winner').textContent = 'You lose this round..'
          totalComputerScore += computerScore
        }
}