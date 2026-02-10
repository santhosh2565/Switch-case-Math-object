console.log ('Dice-game')
let dice = Math.floor(Math.random() * 6)
console.log ("Please Reload the Web Page to roll your dice")
switch (dice){
    case (dice=0):
        console.log("one");
    break;
    case (dice=1):
        console.log("two");
    break;
    case (dice = 2):
        console.log("three");
    break;
    case (dice = 3):
        console.log("four");
    break;
    case (dice = 4):
        console.log("five");
    break;
    case (dice = 5):
        console.log("six")
}

// traffic light
console.log ('Traffic-light')
console.log ("Please Reload the Web Page to change the second time")
const sec = new Date().getSeconds();
switch (true) {
    case (sec < 20): 
        console.log("Red","Seconds:",sec);
        break;
    case (sec < 40): 
        console.log("Yellow","Seconds:",sec);
        break;
    case (sec < 60): 
        console.log("Green","Seconds:",sec);
        break;
    default:
        console.log("Wait for the Signal Lights");
}