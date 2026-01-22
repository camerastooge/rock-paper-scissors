//Rock Paper Scissors
//1. getComputerChoice() - randomly select r/p/s and assign to computerChoice
//2. getHumanChoice() - have human input his choice; make it case-insensitive
//3. create human/computer score variables humanScore and computerScore
//4. write single-round logic
//5. extend to 5-round game
//6. declare winner

function getComputerChoice() {
    let computerChoice;
    let randomNumber = Math.floor(Math.random() * 3)

   switch(randomNumber) {
    case 0:
        computerChoice = "rock";
        console.log(computerChoice);
        break;
    case 1:
        computerChoice = "paper";
        console.log(computerChoice);
        break;
    case 2:
        computerChoice = "scissors";
        console.log(computerChoice);
    break;
   }

   return computerChoice;
}

function getPlayerChoice() {
    let playerChoice = prompt("Choose: Rock, Paper, or Scissors").toLowerCase();
    return playerChoice;
}

console.log(getComputerChoice());
console.log(getPlayerChoice());