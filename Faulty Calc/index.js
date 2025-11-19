console.log("Faulty Calculator")

let a=prompt("Enter The number 1")
let b=prompt("Enter The operation")
let c=prompt("Enter The number 2")

let random = Math.random();
let obj ={
    "+":"-",
    "*":"+",
    "-":"/",
    "/":"**",
}

if(random>0.1){
    // perform correct oprations
    alert(`The result is ${eval(`${a} ${b} ${c}`)}`)

}
else{
    // Wrong Operation
    b=obj[b];
    alert(`The result is ${eval(`${a} ${b} ${c}`)}`)

}