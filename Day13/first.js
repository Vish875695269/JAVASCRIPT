// scope of variable;
// Global scope, local scope(Functional scope), block scope; 

// function greet(){
// let a=10;
// var b=20;
// const c=30;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log("Hello function");
// console.log(a,b,c);
// }
// greet();

// if(true){
//   let a=10;
//   var b=20;
//   const c=30;                      
// }
// console.log(b)

// for(let i=0;i<5;i++){
//     console.log(i);
// } 

// let amount = 20;

// if(true){
//    let amount = 30;
//    console.log(amount);                     
//}

function Greet(){
  console.log("Hello Greet");                      
}
Greet();

const meet = function(){
console.log("Hello Meet");
}