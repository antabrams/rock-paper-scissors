

// Get references to buttons
const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorButton = document.querySelector("#scissors");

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
})

paperButton.addEventListener("click", (e) => {
    let computerSelection = getComputerChoice();
    humanSelection = e.target.textContent;
    playRound(humanSelection, computerSelection);
    document.querySelector("#human-score").textContent = totalHumanScore;
    document.querySelector("#computer-score").textContent = totalComputerScore;
    document.querySelector(".human-choice").textContent = humanSelection;
    document.querySelector(".computer-choice").textContent = computerSelection;
})

scissorButton.addEventListener("click", (e) => {
    let computerSelection = getComputerChoice()
    humanSelection = e.target.textContent;
    playRound(humanSelection, computerSelection);
    document.querySelector("#human-score").textContent = totalHumanScore;
    document.querySelector("#computer-score").textContent = totalComputerScore;
    document.querySelector(".human-choice").textContent = humanSelection;
    document.querySelector(".computer-choice").textContent = computerSelection;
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
            alert(`You win! Your score: ${humanScore}, Computer score: ${computerScore}`);
          totalHumanScore += humanScore
        } else if (humanScore === computerScore) {
          alert(`Its a tie! Your score: ${humanScore}, Computer Score: ${computerScore}`)
        }
        else {
            alert(`You lose... Your score: ${humanScore}, Computer Score: ${computerScore}`);
          totalComputerScore += computerScore
        }
}