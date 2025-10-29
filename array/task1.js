const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
// let colo = [];
// for (color of colors){
//     colo.unshift(color);
// }
// console.log(colo)
let m = [];
for(i= 0; i<colors.length; i++){
    const n = colors[i];
    m.unshift(n);
}
console.log(m);