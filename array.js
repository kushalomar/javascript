// const arr=[0,1,2,3,4,5]
// const myArr= new Array(1,3,5,4)
// console.log(myArr[3]);

// arr.push(6)
// arr.push(8)
// arr.pop()

// arr.unshift(9)
// arr.shift()

// console.log(arr.includes(6))
// console.log(arr.indexOf(3))

// const newArr= arr.join()
// console.log(arr);
// console.log(typeof newArr);

// console.log("A ", arr);
// const myn1= arr.slice(0,2)
// console.log(myn1);
// console.log("B ", arr);
// console.log();


// const myn2= arr.splice(0,3)
// console.log(myn2);
// console.log("B ", arr);

const marevlHeroes= ["thor","Captain America","Ironman"]
const dc= ["Superman","flash","Batman"]
// marevlHeroes.push(dc)
// console.log(marevlHeroes);
// console.log(marevlHeroes[3][2]);

// const hero=marevlHeroes.concat(dc)
// console.log(hero);

const allHeros= [...marevlHeroes,...dc] // spread operator
// console.log(allHeros);

const anotherArr=[1,2,3,[4,5,6],7,[5,6,[6,30]]]
const a1=anotherArr.flat(Infinity)
// console.log(a1);

console.log(Array.isArray("hitesh"));
console.log(Array.from("hitesh"));
console.log(Array.from({name: "hitesh"}));

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3));
