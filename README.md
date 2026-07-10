# Rock-Paper-Scissors
make a rock paper scissors game
Centralize the scores in a state object
 declare a variable userSocre in state that will track the user's score initial value is 0
 declare a variable machineSocre in state that will track the machine's score. initial value is 0

declare a function getUserChoice that will return the user's input
 getUserChoice will be case insensitive

declare a a function getMachineChoice that will return the machine's input
 declare an array that will hold rock paper scissors as strings

crreate a function playRound arguments of userChoice and machineChoice
   declare variable userChoice equal to getUserChoice
   declare variable machineChoice equal to getMachineChoice
   compare userChoice and machineChoice
   if machineChoice is equal to userChoice tie
   if machineChoice is equal to scissors and userChoice is equal to papers 

   OR

   if machineChoice is equal to rock and userChoice is equal to scissors 
  
   OR

   if machineChoice is equal to paper and userChoice is equal to rock user wins
   machine wins round

   else human wins round
     
   increment the winner's score
   display the round winner
   display scores

   
  create a function playGame that will play 5 rounds
   creat a loop that will run 5 times
   call inside the loop play round

   create three button in HTML for user choices

   create a box to display human choice

   creat a box to display machine choice

   create a box that will display human score

   create a box that will display machine score





