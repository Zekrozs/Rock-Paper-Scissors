# Rock-Paper-Scissors
make a rock paper scissors game
Centralize the scores in a state object
 declare a variable userSocre in state that will track the user's score initial value is 0
 declare a variable machineSocre in state that will track the machine's score. initial value is 0

declare a function getUserChoice that will return the user's input
 getUserChoice will be case insensitive

declare a a function getMachineChoice that will return the machine's input
 declare an array that will hold rock paper scissors as strings

crreate a function playRound
  create a loop that will loop three times 
   declare variable userChoice equal to getUserChoice
   declare variable machineChoice equal to getMachineChoice
   compare userChoice and machineChoice
   if machineChoice is equal to userChoice tie
   if machineChoice is equal to scissors and userChoice is equal to papers machine wins
   else user wins

   if machineChoice is equal to scissors and userChoice is equal to rock user wins
   else machine wins

   if machineChoice is equal to rock and userChoice is equal to papers user wins
   else machine wins
     
   increment the winner's score
   display the round winner
   display scores
  the loop will run two times if computer or user wins twice in a row


   
declare a a function getMachineChoice that will return the machine's input



