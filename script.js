// Rock Paper Scissors Game

//function to playGame declared
function playGame(){

    //global score variables initalised
    let humanScore = 0;
    let computerScore = 0;

    //choice functions declared (case insensitive)
    function getComputerChoice() {
        let value = Math.floor(Math.random() * 3);
        if (value == 2) {
            return "rock";
        } else if (value == 1) {
            return "paper";
        } else if (value == 0) {
            return "scissors";
        };
    };

    function getHumanChoice() {
        value = prompt("Your Choice : ");
        return value.toLowerCase();
    };

    //declare playRound function

        //decides the winner

        //increments the score

        //displays the winner and the score

    //call the playRound five times

    //declare the winner along with scorecards
}

playGame()