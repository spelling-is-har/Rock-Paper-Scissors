//TODO: Randomly return "Rock", "Paper" or "Scissors"
let humanScore = 0;
let computerScore = 0;

const move = ["rock", "paper", "scissors"];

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
  let result = 0;

  if (winner === 1) {
    console.log("human wins this round!");
    return ++result;
  } else if (winner === 2) {
    console.log("computer wins this round!");
    return --result;
  } else {
    console.log("this round was a draw!");
    return result;
  }
}

function playGame() {
  let winner = 0;
  for (let i = 0; i < 5; i++) {
    winner += playRound(getHumanChoice(), getComputerChoice());
    console.log("winner score: " + winner);
  }

  //evaluate scores to see who wins the game
  if (winner === 0) {
    console.log("The game was a draw, why don't you try again!");
  } else if (winner > 0) {
    console.log("You win the game!");
  } else {
    console.log("Computer wins the game!");
  }
}

playGame();
