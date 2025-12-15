// let obj = {};
// obj.name="Rohit";
// console.log(obj);
// // key value writetable enumrable configurable; 
// console.log(Object.getOwnPropertyDescriptor(obj, 'name'));
// obj.name="Mohit";

// let obj = {};
// Object.defineProperty(obj, 'name',{
//           value:"Rohit",
//           writable:true,
//           enumerable:true,
//           configurable:true,
// })

// console.log(obj);

// const obj1={
//      name:"Rohit",
//      age:30,
//      account_number:12456354,     
// };
// Object.defineProperty(obj1, 'account_number',{
//         writable:false,  
// })

// obj1.account_number=210325465;
// console.log(obj1.account_number);

// const customer ={
//       name:"Rohit",
//       age:23,
//       account_number:236541664455,
//       balance:4000,  
// }
// name, account_number can not be changed in future;
// Object.defineProperty(customer, "name",{
//      writable:false,
// })
// customer.name="Mohit"
// customer.account_number=213564;
// console.log(customer);

const customer ={
      name:"Rohit",
      age:23,
      account_number:236541664455,
      balance:4000,  
}
let customer2 = Object.create(customer);
customer2.city = "Gorakhpur",
customer2.place ="Araw jagdish",

Object.defineProperty(customer, "name",{
        enumerable:false,
})

for(let key in customer)
  console.log(key);
// console.log(Object.getOwnPropertyDescriptor(Object.prototype, 'toString'));
Object.defineProperty(Object.prototype,"toString",{
enumerable:true,
})
        