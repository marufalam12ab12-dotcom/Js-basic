let myObject = {

name: 'John Doe',
age: 25,
city: 'Example City',
isStudent: true
};

for(const my in myObject){
    console.log(`key: ${my} | type: ${typeof myObject[my]}`);
}