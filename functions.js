// function sayMyName(){
//     console.log("H");
//     console.log("E");
//     console.log("L");
//     console.log("L");
//     console.log("O");   
// }
// sayMyName()

// function sum( a , b){
//     console.log(a+b)
// }
function sum( a , b){
    return a+b
}
const result=sum(3,5)
// console.log(result);

function loginUserMessage(username="User"){
    if (username===undefined) {
        console.log("Please enter a username");
        return   
    }
    return `${username} just logged in`
}
// console.log(loginUserMessage("hitesh"))
// console.log(loginUserMessage());

function calculatePrice(...val){
    return val
}
// console.log(calculatePrice(220,55,8,25));

const user={
    username:"hitesh",
    price:45
}
function handleObject(object){
    console.log(`Username is ${object.username} and price is ${object.price}`);
    
}
// handleObject(user)

const arr=[200,400,5,100]
function array(arr){
    return arr[1]
}
console.log(array(arr));
