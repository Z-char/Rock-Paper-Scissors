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