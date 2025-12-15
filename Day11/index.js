//shallow copy;
// let obj1={
//   a:1,
//   b:2                      
// }

// let obj2 = obj1;
// obj1.a=10;
// console.log(obj2,obj1);

// //Deep copy;
// let obj3 = structuredClone(obj1);
// obj3.a=20;
// console.log(obj3,obj1);

//Nested object;
// const user = {
//     name:"Rohit",
//     balance:42050,
//     address:{
//        pincode:273407,                 
//       city:"Gorakhpur",                  
//     }                    
// }
// // console.log(user.address.pincode);
// // console.log(user.address);

// const user2 = Object.assign({},user);
// console.log(user2);

// user2.address.pincode=341248;
// console.log(user2.address.pincode);

// user2.name="Mohit";
// console.log(user.name);

//Destructing of an objects;
// let obj={
//   name:"Rohit",
//   money:40256,
//   age:30,
//   balance:40,
//   aadhar:"gfdsjsdfjhdgs",
// };

// const {name,age,money} = obj;
// console.log(name,age,money,...obj1)=obj;
// console.log (name,age,money);
// console.log(obj);

// const arr=[3,2,1,5,10];
// //const[first,second]=arr;
// //const[first,second, ,third]=arr;
// const[first,second,...third]=arr;
// console.log(first,second,third);
// console.log(third);

// let obj1={
//   name:"Rohit",
//   money:40256,
//   age:30,
//   arr:[20,30,4,0,6,2,60,50],
//   address:{
//     pincode:273407,
//     city:"Gorakhpur",
//     state:"uttar pradesh",
//   }
// };
// // const {address:{pincode,city,state}}=obj1;
// // console.log(pincode,city,state);

// const {arr:[first]}=obj1;
// console.log(first);


// let user={
//   name:"Rohit",
//   amount:420,
//   greet: function(){
//     console.log("Hello Coder Army");
//   },
//   meet :function(){
//     return 30;
//   }
// }
// console.log(user.greet());
// console.log(user.meet());

let obj = {
  name:"Rohit",
  amount:420,
  age:30,
  greet: function(){
   return 10;
  }
}

console.log(obj.toString());







