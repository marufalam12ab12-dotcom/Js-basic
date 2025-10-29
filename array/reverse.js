let num = [1, 2, 3, 4 ,5];
// console.log(num);
// num.reverse()
// console.log(num);

let rev = [];
for(let r of num){
    rev.unshift(r);
}
console.log(rev);