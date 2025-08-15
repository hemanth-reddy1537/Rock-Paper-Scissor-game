let userScore=0;
let computerSocre=0;
let msg=document.querySelector("#msg");
let user=document.querySelector("#you");
let computer=document.querySelector("#computer");
user.innerText="hi"
let genCompChoice=()=>{
    const options=["rock","paper","scissor"];
    let number=Math.floor(Math.random()*3);
    // number=(Math.random()*3);
    // number=parseInt(number,0)
    return options[number];
}
const drawGame=()=>{
    console.log("game is drawn");
    msg.innerText="game is drawn ! play again";
    msg.style.backgroundColor="black";
    msg.style.color="white";
}
const playGame=(urchoice)=>{
    console.log("user choice is ",urchoice);
    let compChoice=genCompChoice();
    console.log("computerchoice is ",compChoice);
    if(urchoice===compChoice){
        drawGame();
    }
    else {
        let userWin=true;
        if(urchoice==="rock"){
            userWin=(compChoice==="scissor")? true : false;
        }
        else if(urchoice==="paper"){
            userWin=(compChoice==="rock")? true : false;
        }
        else if(urchoice==="scissor"){
            userWin=(compChoice==="paper")? true : false;
        }
        winner(userWin,urchoice,compChoice);
    }
}
const winner=(userWin,urChoice,compChoice)=>{
    if(userWin){
        console.log("user won")
        msg.innerText=`user won! ${urChoice} beats ${compChoice}` ;
        msg.style.backgroundColor="green";
        msg.style.color="white";
        userScore+=1;
        user.innerText=userScore;
    }
    else{
        console.log("computer won");
        msg.innerText=`user lose! ${urChoice} beats ${compChoice}` ;
        msg.style.color="white";
        msg.style.backgroundColor="red";

        computerSocre+=1;
        computer.innerText=computerSocre;
    }
}


let choices=document.querySelectorAll(".choice");
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const urChoice=choice.getAttribute("id");
        playGame(urChoice);
    })
})
user.innerText=userScore;
computer.innerText=computerSocre;

let rules=document.querySelector(".rules");
let show=document.querySelector("#showRules");
let close=document.querySelector("#closeRules");
rules.addEventListener("click",()=>{show.style.display="block"});
close.addEventListener("click",()=>{show.style.display="none"})