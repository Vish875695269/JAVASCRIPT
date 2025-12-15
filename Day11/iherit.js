// let user1={
//   name:"Rohit",
//   age:20,
// }

// let user2={
//     amount:50,
//     age:25,                    
// }

// console.log(user2.amount);

// user2.__proto__=user1;
// console.log(user2.name);

let arr = [10,20,30,40,50]
console.log(arr.__proto__==Array.prototype)
console.log(arr.__proto__.__proto__==Object.prototype)
console.log(arr.__proto__.__proto__.__proto__==null)
