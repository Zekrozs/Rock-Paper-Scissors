'use strict'
let state ={
    userScore: 0,
    machineScore: 0,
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



function playRound(userSelection,machineSelection){

      if(userSelection === machineSelection){
        let result = document.createElement("p")
        result.textContent = 'its a tie!'
        DOM.humanSide.appendChild(result)
        DOM.humanScore.textContent = state.userScore
        DOM.machineScore.textContent = state.machineScore
        
      } 

      else if(machineSelection === 'scissors' && userSelection === 'paper' ||
        machineSelection === 'rock' && userSelection === 'scissors' || 
        machineSelection === 'paper' && userSelection === 'rock'  ){

            state.machineScore++
            let result = document.createElement("p")
            result.textContent = `you lose the round ${machineSelection} beats ${userSelection}`
            DOM.humanSide.appendChild(result)
            DOM.humanScore.textContent = state.userScore
            DOM.machineScore.textContent = state.machineScore

      }
      
      else{
            state.userScore++
            let result = document.createElement("p")
            result.textContent = `you win the round ${userSelection} beats ${machineSelection}`
            DOM.humanSide.appendChild(result)
            DOM.humanScore.textContent = state.userScore
            DOM.machineScore.textContent = state.machineScore

      }

    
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

    const choice = target.closes(['data-choice'])
})