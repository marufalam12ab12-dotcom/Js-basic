// const str = "ACount how many times a string has the letter a"
// let count = 0;
// for(const s of str){
//     if(s == "A" && "a"){
//         count++
//     }
// }
// console.log(count)

// let str = 'Check whether a string contains all the vowels a, e, i, o, u aeiou' ;
// let count = 0;
// for (const a of str){
//     if (a == 'a'|| a== 'e' || a=='i'|| a=='o'|| a=='u'){
//         count++;
//     }
// }

let str = 'Check whether a string contains all the vowels a, e, i, o, u';
let vowels = 'aeiou';
let count = 0;

for (const ch of str.toLowerCase()) {
    if (vowels.includes(ch)) {
        count++;
    }
}

console.log(count);
