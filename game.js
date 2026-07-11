'use strict'
let state ={
    userScore: 0,
    machineScore: 0,
    round: 1,
    userSelection: null,
    machineSelection: null
}

let DOM = {
    humanSide: document.querySelector('.human-side'),
    humanScore: document.querySelector('.human-score'), 

    machineScore: document.querySelector('.machine-score')
}

let outcomes = {
    tie: 'TIE',
    humanWin: 'YOU WIN',
    humanLose: 'COMPUTER WINS'
}

function getUserChoice(choice){
    return choice.id;
}

function getMachineChoice(){
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3 )]
}



function playRound(humanChoice){

      state.userSelection = getUserChoice(humanChoice)
      state.machineSelection = getMachineChoice()



      if(state.userSelection === state.machineSelection){
           return outcomes.tie
   
      } 

      else if(state.machineSelection === 'scissors' && state.userSelection === 'paper' ||
        state.machineSelection === 'rock' && state.userSelection === 'scissors' || 
        state.machineSelection === 'paper' && state.userSelection === 'rock'  ){
           state.machineScore++
           return outcomes.humanLose

      }
      
      else{
            state.userScore++ 
            return outcomes.humanWin

      }
      
    
}


function displayInfo(roundWinner){

    if(roundWinner === outcomes.humanWin){
        let result = document.createElement("p")
        result.textContent = `Round ${state.round}: you win the round ${state.userSelection} beats ${state.machineSelection}`
        DOM.humanSide.appendChild(result)
        DOM.humanScore.textContent = ` your score: ${state.userScore}`
        DOM.machineScore.textContent = `computer score:  ${state.machineScore}`
    }
    else if(roundWinner === outcomes.humanLose){

        let result = document.createElement("p")
        result.textContent = `Round ${state.round}: you lose the round ${state.machineSelection} beats ${state.userSelection}`
        DOM.humanSide.appendChild(result)
        DOM.humanScore.textContent = ` your score: ${state.userScore}`
        DOM.machineScore.textContent = `computer score:  ${state.machineScore}`
    }
    else if(roundWinner === outcomes.tie){
        let result = document.createElement("p")
        result.textContent = `Round ${state.round}: its a tie!`
        DOM.humanSide.appendChild(result)
        DOM.humanScore.textContent = ` your score: ${state.userScore}`
        DOM.machineScore.textContent = `computer score:  ${state.machineScore}`
    }
        state.round++
}


//  function playGame(){
//     let userChoice 
//     let machineChoice 
//     for(let i = 1; i < 6; i++){
//         userChoice = getUserChoice()
//         machineChoice = getMachineChoice()
//         console.log(`round ${i}`)
//         playRound(userChoice,machineChoice )
//     }

//     if(state.userScore > state.machineScore){
//         console.log('you win')
//     }
//     else if (state.userScore < state.machineScore){
//         console.log('you lose')
//     }
//     else(console.log('tied!'))
//  }



let wrapper= document.querySelector('.RPS-game')

wrapper.addEventListener('click', e => {
    const target = e.target

    const humanChoice = target.closest('[data-choice]')

    if(humanChoice){
        const roundresult = playRound(humanChoice)
        displayInfo(roundresult)


    }
})