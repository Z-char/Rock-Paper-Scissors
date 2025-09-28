function getComputerChoice() {
    return ["rock", "paper", "scissors"][Math.round(Math.random() * 3)];
}

// console.log(getComputerChoice());

function getHumanChoice() {
    // const dict = {"rock": 0, "paper": 1, "scissors": 2};
    // return ["rock", "paper", "scissors"][dict[prompt("Please choose rock, paper, or scissors?")]];
    return prompt("Please choose rock, paper, or scissors?");
}

// console.log(getUserChoice());

function playGame() {
    const playRound = function() {
        let humanScore = 0, computerScore = 0;
        const dict = {"rock": 0, "paper": 1, "scissors": 2};
        return function(humanChoice, computerChoice) {
            const humanChoiceNumber = dict[humanChoice], computerChoiceNumber = dict[computerChoice];
            if (humanChoiceNumber === computerChoiceNumber) {
                console.log("Draw!");
            } else if (humanChoiceNumber === (computerChoiceNumber + 1) % 3) {
                console.log("You Win!");
                humanScore += 1;
            } else {
                console.log("You Lose!");
                computerScore += 1;
            }
        }
    }();
    for (let i = 0; i < 5; ++i) {
        const humanChoice = getHumanChoice(), computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }
}

playGame();