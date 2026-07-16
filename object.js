//Objet.create      constructor method

// const mySym=Symbol("Key1")  // symbol is used as key in object
// const user={            // nonn singleton object
//     name:"hitesh",
//     age:18,
//     [mySym]:"MyKey1",
//     "Full Name":"Kushal Omar",
//     location: "Fatehpur",
//     email: "Kushal@google.com"
// }
// console.log(user.age);
// console.log(user["age"]);
// console.log(user["Full Name"]);
// console.log(user[mySym]);

// user.email="kuhsal@gmail.com"
// Object.freeze(user)  // freeze all the key values
// user.email="kuhsalhotmail.com"
// console.log(user);

// user.greeting= function(){
//     console.log("Hello user");   
// }
// user.greeting2= function(){
//     console.log(`Hello user , ${this.name}`);   
// }
// console.log(user.greeting());
// console.log(user.greeting2());


const tinderUser= new Object()   // Singleton object

tinderUser.id="123abc"
tinderUser.name= "Sam"
tinderUser.isLoggedIn=false

// console.log(tinderUser);

const regularUser= {
    email:"some@gmail.com",
    fullname:{
        userfullname:{
            firstName: "hitesh",
            lastName: "choudhary"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstName);

const obj1={
    1: "a", 2:"b"
}
const obj2={
    3: "a", 4:"b"
}
// const obj3={obj1,obj2}

// const obj3=Object.assign({},obj1,obj2)

const obj3 ={...obj1,...obj2} // spread
// console.log(obj3);

const users=[
    {
        id:1,
        email:"h@gamil.com"
    }
]
// console.log(users[0].email);

// console.log(tinderUser);

// console.log(Object.keys(tinderUser));  
// console.log(Object.values(tinderUser));  
// console.log(Object.entries(tinderUser));
// console.log(tinderUser.hasOwnProperty("isLoggedIn"));

const course={
    courseName:"Java Script",
    price:"999",
    courseTnstructor:"hitesh"
}

const {courseTnstructor: instructor} =course  // to print values of a object directly through keys
// console.log(courseTnstructor);
console.log(instructor);


//API DATA FORMAT OBJECT, ARRAY OF OBJECT

// {
//     "name":"kushal",
//     "courseName":"Java Script",
//     "price":"free"
// }

[
    {},
    {},
]