function OddorEven(numbers){
    console.log(numbers);
    let sum = 1;
    let bug = 1;
    for(number of numbers){
        console.log(number)
    if(number % 2 === 1){
        sum = sum * number;
        }
    else if(number % 2 === 0){
        bug = number / bug ;
        }
    }
    
    return {sum,bug};
    

}

const numbers = [2,3,4,5,6,8,7];
const result = OddorEven(numbers);
console.log(result.sum);
console.log(result.bug.toFixed(4));


