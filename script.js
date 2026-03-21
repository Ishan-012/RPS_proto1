// Rock Paper Scissors Game

//function to playGame declared
function playGame(){

    //global score variables initalised
    let humanScore = 0;
    let computerScore = 0;

    //choice functions declared (case insensitive)
    function getComputerChoice() {
        return Math.floor(Math.random() * 3);
    };

    function getHumanChoice() {
        value = prompt("Your Choice : ");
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
        console.log(result);
        console.log(`Your Score = ${humanScore}\nComputer Score = ${computerScore}`);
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