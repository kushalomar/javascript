const user={
    username:"hitesh",
    welcomeMessage: function(){
        console.log(`${this.username}, wlecome to thse website`);
        console.log(this); // current context/ value
    }
    
}
// user.welcomeMessage();
// user.username="sam"
// user.welcomeMessage();
// console.log(this); // empty object

// function chai() {
//     let username="hitesh"
//     console.log(this.username);
// }
// chai()

const chai=() =>{   // arrow function
    let username="hitesh"
    console.log(this);
}
// chai()

// const addTow=(num1,num2) =>{
//     return num1+num2
// }
// const addTow=(num1,num2) =>  num1+num2  //implicit return => no return keyword required
const addTow=(num1,num2) =>  (num1+num2)    // in paranthesis return is not required
console.log(addTow(3,5));

// Immediately Invoked function Expression (IFEE)
// thesse function run directly and semicolon is required at last

(function  chai(){ // named IFEE
    console.log("DB Connected");
    
})();
( (name) =>{
    console.log(`DB Connected to ${name}`);
})("hitesh")