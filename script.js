// Rock Paper Scissors Game

//function to playGame declared
function playGame(){

    //global score variables initalised
    let humanScore = 0;
    let computerScore = 0;

    //selection representing variables initialised
    let humanSelection;
    let computerSelection;

    //choice functions declared (case insensitive)
    function getComputerChoice() {
        let value = Math.floor(Math.random() * 3);
        if (value == 2) {
            computerSelection = "rock";
        } else if (value == 1) {
            computerSelection ="paper";
        } else if (value == 0) {
            computerSelection = "scissors";
        };
        return value;
    };

    function getHumanChoice() {
        value = prompt("Your Choice : ");
        humanSelection = value;
        if (value.toLowerCase() === "rock") {
            return 0;
        }
        else if (value.toLowerCase() === "paper") {
            return 1;
        }
        else if (value.toLowerCase() === "scissors") {
            return 2;
        }
    };

    //declare playRound function
    function playRound(humanChoice, computerChoice) {

        //decides the winner
        let result;
        if (((humanChoice - computerChoice + 3) % 3) === 0) {
            result = "Tie";
        }
        else if (((humanChoice - computerChoice + 3) % 3) === 1) {
            result = "You Win";
        }
        else if (((humanChoice - computerChoice + 3) % 3) === 2) {
            result = "Computer Win";
        };

        //increments the score
        if (result === "You Win") {
            humanScore += 1;
        }
        else if (result === "Computer Win") {
            computerScore += 1;
        }

        //displays the winner and the score
        console.log(`Your Choice : ${humanSelection}\nComputer Choice : ${computerSelection}\n${result}\nYour Score = ${humanScore}\nComputer Score = ${computerScore}`);
    }
    //call the playRound five times
    for(let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);
    }

    //declare the winner along with scorecards
}

playGame()