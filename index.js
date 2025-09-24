const { reject } = require("lodash");

function myDisplayer(some) {
    console.log(some);
}

function myCalc(num1, num2) {
    let sum = num1 + num2;
    return sum;
}

let result = myCalc(5, 5);
myDisplayer(result)

const myPromise = new Promise((resolve, reject) =>{
    resolve("Success")
})

.then(value => {
    console.log(value)
})

.catch(err =>{
    console.log(err)
})

function a(){
    return Promise.resolve("a")
}

function b(){
    return "b"
}

console.log(a())
console.log(b())

function* range(start, end){
    while(start<end){
        yield start;
        start +=1
    }
}

for (i of range(1, 10)){
    console.log(i)
}