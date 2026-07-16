/* falsy values
0,  -0, false,  BigInt 0n,  "", null,   undefined,  NaN
truthy values
[], {}, "0",    "false",    " ",    function(){}
*/

// Nullish Coalescing Operator (??) : null undefined

let val;
// val=5 ?? 10
// val=null ?? 10
// val= undefined ?? 15
// val=null ?? 10 ??20
val= null ?? null
console.log(val);

const price=100
price >=90 ? console.log("greater than 90"): console.log("less than 90");
;
