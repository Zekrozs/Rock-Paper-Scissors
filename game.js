'use strict'
let state ={
    userScore: 0,
    machineScore: 0,
}

function getUserChoice(){
    return prompt("Choose rock, paper, or scissors:").toLowerCase();
}

function getMachineChoice(){
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3 )]
}



function playRound(userSelection,machineSelection){

      if(userSelection === machineSelection){
        console.log('its a tie')
      } 

      else if(machineSelection === 'scissors' && userSelection === 'paper' || machineSelection === 'rock' && userSelection === 'scissors' || machineSelection === 'paper' && userSelection === 'rock'  ){
        console.log(`you lose the round. ${machineSelection} beats ${userSelection}`)
        state.machineScore++
        console.log(` computer score: ${state.machineScore}`)
        console.log(` your score: ${state.userScore}`)
      }
      
      else{
        console.log(`you win the round. ${userSelection} beats ${machineSelection}`)
        state.userScore++
        console.log(` computer score: ${state.machineScore}`)
        console.log(` your score: ${state.userScore}`)
      }

    
}


 function playGame(){
    let userChoice 
    let machineChoice 
    for(let i = 1; i < 6; i++){
        userChoice = getUserChoice()
        machineChoice = getMachineChoice()
        console.log(`round ${i}`)
        playRound(userChoice,machineChoice )
    }

    if(state.userScore > state.machineScore){
        console.log('you win')
    }
    else if (state.userScore < state.machineScore){
        console.log('you lose')
    }
    else(console.log('tied!'))
 }



let btn = document.querySelector('.btn')

btn.addEventListener('click', e=> playGame())