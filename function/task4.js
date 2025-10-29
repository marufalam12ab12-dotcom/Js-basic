// function count_zero(numbers){
//     let count = 0;
//     for (let char of numbers){
//         if(char === '0'){
//             count++;
//         }
//     }
//     return count;
// }
// const numbers = '100010110';
// const result = count_zero(numbers);
// console.log(result);

function count_string(string){
    let st = 0;
    for(str of string){
        if(str === 'a'){
            st++;
        }
    }
    return st;

}
const string = ('amader des er nam bangladesh');
const result = count_string(string);
console.log(result);