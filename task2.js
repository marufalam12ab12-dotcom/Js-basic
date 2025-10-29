const weight =(50)
const height = (1.68)
const   BMI = weight / height ** 2

// console.log(BMI . toFixed(2));
if(BMI<18.5){
    console.log("you are underweight.")
}
else if(BMI>= 18.5 && BMI <=24.9){
        console.log("you are normal");

        if(BMI >=25 &&  BMI<= 29.9){
            "you are overweight"
        }
}
else{
    "Otherwise, you are obese."
}