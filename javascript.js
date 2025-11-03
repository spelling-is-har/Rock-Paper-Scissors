//TODO: Randomly return "Rock", "Paper" or "Scissors"
let humanScore = 0;
let computerScore = 0;

const move = ["rock", "paper", "scissors"];

function getComputerChoice() {
  //gets random number between 1-3
  let choice = Math.floor(Math.random() * 3);
  console.log("getComputerChoice: " + choice);
  console.log("computer choice: " + move[choice]);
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
    console.log("human wins");
  } else if (winner === 2) {
    console.log("computer wins");
  } else {
    console.log("draw");
  }
}

playRound(getHumanChoice(), getComputerChoice());
