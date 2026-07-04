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

console.log(getMachineChoice())
