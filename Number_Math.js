let num= new Number(3)
// console.log(num)
// console.log(num.toString())
// console.log(num.toFixed(2))
const score= 2442.2
// console.log(score.toPrecision(4))

const hundreds=10000000
// console.log(hundreds.toLocaleString('en-IN'));

console.log(Math.round(4.6))
console.log(Math.abs(-4.6))
console.log(Math.ceil(4.5)) // always greater
console.log(Math.floor(4.5)) // always less

console.log(Math.min(4,9,2,1));
console.log((Math.random()*10)+1);

const min=1
const max=6
console.log(Math.floor((Math.random()* (max-min+1))) + min)

// to generate between max and min both insclusive multiplly the random with max-min+1  and add min