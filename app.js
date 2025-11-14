
var fage=+prompt("What is your age ?")
if(fage<=12){
    console.log("You are child")
}

else if(fage<=19){
    console.log("You are Teenager")
}
else if(fage<=59){
    console.log("You are Adult")
}

else if(fage>=60){
    console.log("You are Senior Citizen")
}

else {
    console.log("Invalid number")
}