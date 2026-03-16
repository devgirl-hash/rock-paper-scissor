let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userScores = document.querySelector("#userScore");
let compScores = document.querySelector("#compScore");

//to generate computer choice
const genCompChoice = () => {
    let options = ["Rock", "Paper", "Scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};

//to draw game
const drawGame = () => {
    msg.innerText = "Great minds think alike 😄";
};

//to show winner
const showWinner = (userWin) => {
    if (userWin){
        userScore++ ;
        userScores.innerText = userScore; 
        msg.innerText = "You beat the computer!";
    }
    else{
        compScore++ ;
        compScores.innerText = compScore; 
        msg.innerText = "Computer got you!";
    }
} 

//to check user choice
const playGame = (userChoice) => {
    console.log("user choice = ",userChoice);
    let compChoice = genCompChoice();
    console.log("computer choice =", compChoice);

    //check conditions
    if (userChoice === compChoice){
        drawGame();
    }
    else {
        let userWin = true;
        if (userChoice === "Rock"){
            userWin = compChoice === "Paper" ? false : true;
        }
        else if (userChoice === "Paper"){
            userWin = compChoice === "Scissors" ? false : true;
        }
        else {
            userWin = compChoice === "Rock" ? false : true;
        }
        showWinner (userWin);
    }

}

choices.forEach( (choice) => {
    choice.addEventListener("click" , () => {
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});