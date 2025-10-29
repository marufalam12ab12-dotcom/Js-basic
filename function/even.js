function forEven(numbers){
    let sum = 0;
    for(number of numbers){
        console.log(number);
    if(number % 2 === 0){
        sum = sum + number;
        }
    }
    return sum;
}

const numbers = [1,2,4,6,8];
const even= forEven(numbers);
console.log('even numbers sum', even);