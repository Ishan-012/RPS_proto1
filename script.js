// Rock Paper Scissors Game

//function to playGame declared
function playGame(){
    const res = document.getElementById("result");
    const win = document.getElementById("finalScore");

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
            computerSelection = "scissors";
        } else if (value == 1) {
            computerSelection ="paper";
        } else if (value == 0) {
            computerSelection = "rock";
        };
        return value;
    };

    // function getHumanChoice() {
    //     value = prompt("Your Choice : ");
    //     humanSelection = value;
    //     if (value.toLowerCase() === "rock") {
    //         return 0;
    //     }
    //     else if (value.toLowerCase() === "paper") {
    //         return 1;
    //     }
    //     else if (value.toLowerCase() === "scissors") {
    //         return 2;
    //     }
    // };

    const div = document.querySelector("div");

    function updateFinalScore() {
        if (humanScore === 5 && computerScore < 5) {
            win.textContent = "You Won The Round!";
        } else if (humanScore < 5 && computerScore === 5) {
            win.textContent = "Computer Won The Round!";
        } else if (humanScore === 5 && computerScore === 5) {
            win.textContent = "It's a Tie!";
        }
    }

    div.addEventListener("click", (e) => {
        let humanChoice;
        humanSelection = e.target.id;
        switch(humanSelection) {
            case "rock":
                humanChoice = 0;
                break;
            case "paper":
                humanChoice = 1;
                break;
            case "scissors":
                humanChoice = 2;
        }
        const computerChoice = getComputerChoice()
        playRound(humanChoice, computerChoice);
    })

    //declare playRound function
    function playRound(humanChoice, computerChoice) {

        //decides the winner and increments the score
        let result;
        if (((humanChoice - computerChoice + 3) % 3) === 0) {
            result = "Tie";
        }
        else if (((humanChoice - computerChoice + 3) % 3) === 1) {
            result = "You Win";
            humanScore += 1;
        }
        else if (((humanChoice - computerChoice + 3) % 3) === 2) {
            result = "Computer Win";
            computerScore += 1;
        };

        //displays the winner and the score
       res.innerText = `Your Choice : ${humanSelection}\nComputer Choice : ${computerSelection}\n${result}\nYour Score = ${humanScore}\nComputer Score = ${computerScore}`;

       updateFinalScore();
    }
    //call the playRound five times
    // for(let i = 0; i < 5; i++) {
    //     const humanChoice = getHumanChoice();
    //     const computerChoice = getComputerChoice();

    //     playRound(humanChoice, computerChoice);
    // }
}

playGame();