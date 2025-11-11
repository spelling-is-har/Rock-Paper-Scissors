let humanScore = 0;
let computerScore = 0;

const move = ["rock", "paper", "scissors"];

const rockButton = document.querySelector(".rock");
const paperButton = document.querySelector(".paper");
const scissorsButton = document.querySelector(".scissors");
const resultsDiv = document.querySelector(".results");

rockButton.addEventListener("click", (event) =>
  playRound(0, getComputerChoice())
);
paperButton.addEventListener("click", (event) =>
  playRound(1, getComputerChoice())
);
scissorsButton.addEventListener("click", (event) =>
  playRound(2, getComputerChoice())
);

function getComputerChoice() {
  //gets random number between 1-3
  let choice = Math.floor(Math.random() * 3);
  console.log("the computer played: " + move[choice]);
  //returns index position of move array
  return choice;
}

function getHumanChoice() {
  //Prompt user for choice and make lowercase
  let choice = prompt("rock, paper or scissors?");
  choice = choice.toLocaleLowerCase();

  //check for valid moves
  if (move.includes(choice)) {
    console.log("This is your choice index: " + move.indexOf(choice));
    //returns the index position of move array
    return move.indexOf(choice);
  } else {
    console.log("invalid move. Please enter rock, paper or scissors");
  }
}

function playRound(humanChoice, computerChoice) {
  //Formula for calculating winner of game
  let winner = (3 + humanChoice - computerChoice) % 3;

  if (winner === 1) {
    console.log("human wins this round!");
    resultsDiv.textContent = "Human wins this round!";
    humanScore++;
    updateScore(humanScore, computerScore);
  } else if (winner === 2) {
    console.log("computer wins this round!");
    resultsDiv.textContent = "Computer wins this round!";
    computerScore++;
    updateScore(humanScore, computerScore);
  } else {
    console.log("this round was a draw!");
    resultsDiv.textContent = "This round was a draw!";
  }
}

function updateScore(humanScore, computerScore) {
  const humanResult = document.querySelector(".humanScore");
  const computerResult = document.querySelector(".computerScore");

  if (humanScore === 5) {
    alert("Human Wins");
    humanScore = 0;
    computerScore = 0;
    resultsDiv.textContent = "Choose your weapon!";
  }

  if (computerScore === 5) {
    alert("Computer Wins");
    humanScore = 0;
    computerScore = 0;
    resultsDiv.textContent = "Choose your weapon!";
  }

  computerResult.textContent = computerScore;
  humanResult.textContent = humanScore;
}
