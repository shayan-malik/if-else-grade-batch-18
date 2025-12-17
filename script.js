let userInput = prompt("Enter Your Marks");

if (userInput <= 100 && userInput >= 90){
    alert("Grade A1");
}

else if(userInput <= 90 && userInput >= 80){
    alert("Grade A");

}

else if(userInput <= 80 && userInput >= 70){
    alert("Grade B");

}

else if(userInput <= 70 && userInput >= 60){
    alert("Grade C");

}

else if(userInput <= 60 && userInput >= 50){
    alert("Grade D");

}

else if(userInput <= 50 && userInput >= 40){
    alert("Grade E");
}

else{
    alert("Fail");
}

