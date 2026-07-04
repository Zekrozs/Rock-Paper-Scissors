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

function playRound(getUserChoice,getMachineChoice){
    const humanChoice = getUserChoice()
    const machineChoice = getMachineChoice()

      if(userChoice === machineChoice){
        console.log('its a tie')
      } 

      if(machineChoice === 'scissors' && userChoice === 'paper' || machineChoice === 'rock' && userChoice === 'scissors' || machineChoice === 'paper' && userChoice === 'rock'  ){
        console.log(`you lose the round. ${machineChoice} beats ${userChoice}`)
        state.machineScore++
        console.log(` computer score: ${state.machineScore}`)
        console.log(` your score: ${state.userScore}`)
      }
      
      else{
        console.log(`you win the round. ${userChoice} beats ${machineChoice}`)
        state.userScoreScore++
        console.log(` computer score: ${state.machineScore}`)
        console.log(` your score: ${state.userScore}`)
      }

    
}

function declareWinner(){
    if(state.userScore > state.machineScore){
        console.log('you win the game')
    }
    else{
        console.log('you lose the game')
    }
}

playRound()
declareWinner()