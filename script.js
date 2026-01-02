/*console.log("hello world")
alert("Good Morning")
document.write("welcome to js ")*/


const pi=3.14
console.log(typeof(pi))
console.log(pi)

var myname 
myname ="Silpa"

let profession ="student"
profession ="engineer"
console.log(profession)

console.log(100/4)
console.log(10%5)
console.log(2**5)

let a = 2
a+= 3
console.log(a)


let flag1 = true
let flag2 = false

// logical
console.log(flag1 || flag2)
console.log(flag1 && flag2)
console.log(!flag1)

let c=10
let d="10"

console.log(c == d)
console.log( c ===d)

console.log(c>d)
console.log(flag1 != flag2) || (2 == 3)

// conditional statements 

let x =10
let y=20

if(x>y)
{
    console.log(`${x} is greater than ${y}`)
}
else if(x==y){
    console.log(`${x} is equal to ${y}`)
}
else{
    console.log(`${x} is less than ${y}`)
}

// let time = new Date().getHours()
// console.log(time)
let time = 13
if (time < 12) {
    console.log("Good Morning");
}
else if (time < 18) {
    console.log("Good Afternoon");
}
else {
    console.log("Good Evening");
}


// for loop

let sum=0
let esum=0
for(let i=0; i<=10; i++){
    sum+= i    
     if (i % 2 === 0){
        esum+= i}
    
   
}
console.log(sum)
console.log(esum)


// objects

let student = {
    name:"danny",
    age:22,
    profession:"student"
}
console.log(student)
console.log(student.name)

// arrays
let seasons = ['winter','spring','autumn']
console.log(seasons)
console.log(seasons.length)
console.log(seasons[2])

for(i=0; i<=2; i++){
    console.log(seasons[i])

}

// functions

/*function sumofeven(){
    let sum =0
    for(let i=0; i<=10; i++){
        if(i%2 == 0){
            sum+=i
        }
    }
    return sum
}
// console.log(sum)

let n=50
const output = sumofeven()
console.log(output)*/


function checkVotingEligibility(age) {
    if (age < 0) {
        return "Invalid age";
    }
    else if (age >= 18) {
        return "Eligible for voting";
    }
    else {
        return "Not eligible for voting";
    }
}

let age = 2;
console.log(checkVotingEligibility(age));
// array of objects

const employees = [
    {name:"joe",age:20},
    {name:"elli",age:19},
    {name:"mira",age:23}
]

employees.forEach(display)

function display(val){
    console.log(val.name)
}

let numbers= [10,20,30,40,50]
numbers.forEach(displaynum)

function displaynum(val){
    console.log(val+5)
}

// arrow functions

const add=(a,b) =>{
    return a+b
}
console.log(add(5, 4))

const sumofeven=()=>
    {
    let sum =0
    for(let i=0; i<=10; i++){
        if(i%2 == 0){
            sum+=i
        }
    }
    return sum
}

console.log(sumofeven());
let abc = document.getElementById("demo")
abc.textContent="heloo there"

const h=document.getElementsByClassName("intro")
abc.innerHTML=h[0].innerHTML

const output= document.querySelector("#output")
// o.textContent = "Hello RIT"

function displaydate(){
    document.getElementById("demo").innerHTML = Date()
}
