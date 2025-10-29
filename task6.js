const price = (50)
const age = (11)



if(age > 10){
    console.log("Free")
}
else if(age<25) {
    const discount = price * 50/100;
    const payAmount = price -discount;
    console.log(payAmount)
}