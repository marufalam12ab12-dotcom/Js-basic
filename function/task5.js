function even_odd(numbers){
    let evens = [];
    let odds = [];
    for(let number of numbers){
        if(number % 2 === 0){
            evens.push(number);
        }
        else if(number % 2 === 1){
            odds.push(number);
         }
    }
    return {odds,evens};
    
}
const numbers = [1,2,3,4,5,6,7,8,9,10];
const result = even_odd(numbers);
console.log(result);
