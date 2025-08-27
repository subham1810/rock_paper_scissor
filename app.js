let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const refresh = document.querySelector("#refresh-btn");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");



const genCompChoice = () => {
    const option = ["rock","paper","scissors"];
    const randIDX = Math.floor(Math.random() * 3);
    return option[randIDX];
};

const drawGame = () => {
    msg.innerText = "Game was draw! play Again";
};

const showWinner = (userwin, userChoice, compChoice) => {
    if(userwin){
        userscore++;
        userScorePara.innerText = userscore;
        msg.innerText = `you win! your ${userChoice} beats ${compChoice}`; 
    }else{
        computerscore++;
        compScorePara.innerText = computerscore;
        msg.innerText = `you loss! ${compChoice} beats your ${userChoice}`;
    }
};

const playgame = (userChoice) => {
    console.log("user choice =", userChoice)
    //Generate Computer Choice
    const compChoice = genCompChoice();
    console.log("comp choice =",compChoice);

    if (userChoice === compChoice){
        //Draw Game
        drawGame();
    }   else    {
        let userwin = true;
        if(userChoice === "rock"){
            userwin = compChoice === "paper" ?  false : true ;
        }else if(userChoice === "paper"){
            userwin=compChoice === "scissors"  ?   false : true;
        }else{
           userwin = compChoice === "rock" ? false : true;
        }
        showWinner(userwin, userChoice, compChoice);
    }

};



choices.forEach((choice) => {
    choice.addEventListener("click", () =>  {
        const userChoice = choice.getAttribute("id");
        playgame(userChoice);
    });
});

refresh.addEventListener("click", () => {
    userscore = 0;
    computerscore = 0;
    userScorePara.innerText = userscore;
    compScorePara.innerText = computerscore;
    msg.innerText = "Play your Move";
});
