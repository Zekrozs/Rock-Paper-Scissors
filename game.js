'use strict'
let state ={
    userScore: 0,
    machineScore: 0,
    round: 1
}

let DOM = {
    humanSide: document.querySelector('.human-side'),
    humanScore: document.querySelector('.human-score'), 

    machineScore: document.querySelector('.machine-score')
}

function getUserChoice(choice){
    return choice.id;
}

function getMachineChoice(){
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3 )]
}



function playRound(humanChoice){

    const userSelection = getUserChoice(humanChoice)
    const machineSelection = getMachineChoice()

      if(userSelection === machineSelection){
        let result = document.createElement("p")
        result.textContent = `Round ${state.round}: its a tie!`
        DOM.humanSide.appendChild(result)
        DOM.humanScore.textContent = ` your score: ${state.userScore}`
        DOM.machineScore.textContent = `computer score:  ${state.machineScore}`
        
      } 

      else if(machineSelection === 'scissors' && userSelection === 'paper' ||
        machineSelection === 'rock' && userSelection === 'scissors' || 
        machineSelection === 'paper' && userSelection === 'rock'  ){

            state.machineScore++
            let result = document.createElement("p")
            result.textContent = `Round ${round}: you lose the round ${machineSelection} beats ${userSelection}`
            DOM.humanSide.appendChild(state.round)
            DOM.humanScore.textContent = ` your score: ${state.userScore}`
            DOM.machineScore.textContent = `computer score:  ${state.machineScore}`

      }
      
      else{
            state.userScore++
            let result = document.createElement("p")
            result.textContent = `Round ${state.round}: you win the round ${userSelection} beats ${machineSelection}`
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

        playRound(humanChoice)
    }
})