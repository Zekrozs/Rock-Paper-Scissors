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
    return choice.dataset.choice;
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

    let result = document.createElement("p")
    result.classList.add('results')

    if(roundWinner === outcomes.humanWin){
        result.textContent = `Round ${state.round}: you win the round ${state.userSelection} beats ${state.machineSelection}`
    }

    else if(roundWinner === outcomes.humanLose){
        result.textContent = `Round ${state.round}: you lose the round ${state.machineSelection} beats ${state.userSelection}`
    }

    else if(roundWinner === outcomes.tie){
        result.textContent = `Round ${state.round}: its a tie!`
    }

        DOM.humanSide.appendChild(result)
}


function displayScores(){
    DOM.humanScore.textContent = ` your score: ${state.userScore}`
    DOM.machineScore.textContent = `computer score:  ${state.machineScore}`
}

function progressRound(){
   state.round++
}

function endGame(){
    const buttons = document.querySelectorAll('.btn')
    const restartBtn = document.createElement('button')
    restartBtn.textContent = 'play again'
    restartBtn.dataset.restart = 'restart'
    if(state.round === 5){
        buttons.forEach(button => button.style.pointerEvents = 'none')
        wrapper.appendChild(restartBtn)
        return true
    }


}

function resetState(){
    state.userScore = 0
    state.machineScore = 0
    state.round = 1
}

function resetUi(button){
    const resultsNode = document.querySelectorAll('.results')
    resultsNode.forEach(result => result.remove())
    const buttons = document.querySelectorAll('.btn')
    DOM.humanScore.textContent = ` your score: ${state.userScore}`
    DOM.machineScore.textContent = `computer score:  ${state.machineScore}`
    button.remove()

    buttons.forEach(button => button.style.removeProperty('pointer-events'))

}

function declareWinner(){


    if(state.machineScore > state.userScore){
        alert('you lost the game')
    }
    else if(state.machineScore <  state.userScore){
        alert('you won the game')
    }
    else{
        alert('you tied!')
    }
}

let wrapper= document.querySelector('.RPS-game')

wrapper.addEventListener('click', e => {
    const target = e.target

    const humanChoice = target.closest('[data-choice]')

    if(humanChoice){
        const roundresult = playRound(humanChoice)
        const gameOver = endGame()

        displayScores()
        displayInfo(roundresult)
        progressRound()

            if(gameOver){
                declareWinner()
        }
    }

    const restartButton = target.closest('[data-restart]')

    if(restartButton){
        resetState()
        resetUi(restartButton)
    }
})