// function evenNumber(number){
//     const len = number.length;
//     console.log(len);
//     if(len % 2 === 0){
//         console.log('even number')
//         return true;
//     }
//     else{
//         console.log('odd number')
//         return false;
//     }
    
// }
// const name = evenNumber('nandail');
// console.log(name);


// function dodouble(double,tripale){
//     if(double === true){
//         const result = tripale * 2;
//         return result;
//     }
//     else{
//         const result = tripale * 3;
//         return result;
//     }
// }

// console.log(dodouble(true,3));
// console.log(dodouble(false,2));


// function forArray (numbers){
//     const len = numbers.length;
//     return len;
// }

// forArray([1,2,3,4,5,6,7]);


function forObject (person){
    const age = person.age;
    return age;
}
const person = {
    age: 30,
    year : 2025,
};
console.log(forObject(person));
