function make_avg(numbers){
    const len = numbers.length;
    let sum = 0;

    console.log(len);
    for(number of numbers){
        sum = sum + number;
    }
    const avg = sum / len;
    return {sum,avg};
}

const numbers = [2,4,6,8];
const result = make_avg(numbers);