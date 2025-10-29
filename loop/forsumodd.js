let sum = 0;
for(let num = 91; num <= 129; num++){
    
    if(num % 2 === 1){
        sum = num + sum;
        console.log(sum);
        console.log(num);
    }
}