let date= new Date()
// console.log(date.toString())
// console.log(date.toDateString())
// console.log(date.toISOString())
// console.log(date.toJSON())
// console.log(date.toLocaleString())
// console.log(date.toLocaleDateString())
// console.log(typeof date)

// let myDate= new Date(2024,2,4)
// let myDate= new Date(2024,2,4,5,3)
// let myDate= new Date("2025-01-14")
let myDate= new Date("02-01-2014")
// console.log(myDate.toLocaleString());

let myTime= Date.now()
// console.log(myTime)
// console.log(Math.floor(Date.now()/1000));

let newDate=new Date()
// console.log(newDate.getDay());
// console.log(newDate.getMonth()+1);
console.log(newDate.toLocaleString('default',{
    weekday: "long",
}));
