function getComputerChoice() {
    return ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)];
}

// console.log(getComputerChoice());

function getHumanChoice() {
    // const dict = {"rock": 0, "paper": 1, "scissors": 2};
    // return ["rock", "paper", "scissors"][dict[prompt("Please choose rock, paper, or scissors?")]];
    return prompt("Please choose rock, paper, or scissors?");
}

// console.log(getUserChoice());

const playRound = function() {
    let humanScore = 0, computerScore = 0;
    let finish = false;
    const dict = {"rock": 0, "paper": 1, "scissors": 2};
    return function(humanChoice, computerChoice) {
        if (finish) return;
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
        document.querySelector("#yourScore").innerHTML = humanScore;
        document.querySelector("#comScore").innerHTML = computerScore;
        if (humanScore === 5) {
            let u = document.querySelector("#winner");
            u.innerHTML = "You Win!";
            u.hidden = false;
            finish = true;
            return;
        } else if (computerScore === 5) {
            let u = document.querySelector("#winner");
            u.innerHTML = "Computer Win!";
            u.hidden = false;
            finish = true;
            return;
        }
    }
}();
function playGame(choice) {
    const humanChoice = choice, computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
}

["paper", "rock", "scissors"].forEach(choice => {
    document.querySelector(`#${choice}`).addEventListener("click", () => {
        playGame(choice);
    });
});