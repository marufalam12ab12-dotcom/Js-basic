const number = (6)
if(number >= 90 && number <=100){
    console.log("A+")
}
else if(number >= 80 && number <90){
    console.log("A");

    if(number >= 70 && number <80){
        console.log("B");
    }
    if(number >=60 && number <70){
        console.log("C")
    }
    if(number >= 50 && number <60){
        console.log("D")
    }
    if(number>=33 && number <50){
        console.log("E");
    }
}

else{
        console.log("F")
    }