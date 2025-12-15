// function ;
// function greet(){
//  console.log("Hello Coder Army"); 
//  console.log("Welcome to India");
//  console.log("India is Great");                     
// }

// greet();

// add program;
// function sum(number1, number2){
//     console.log(number1+number2)                    
// };

// sum(3,4);

// multiplication function;
// function mul(num1,num2){
// //      console.log(num1*num2); 
//      return num1*num2;                 
// };
// console.log(mul(3,4));

// result ;
// const fun1 = function(){
//      console.log("Hello coder army");
//      console.log("Welcome to India");
//      console.log("India is great");
//        return "money";
// }
// console.log(fun1());

// Arrow function in js;
// const sum = (number1,number2)=>{
//      return number1+number2;
// }
// console.log(sum(3,4));


// const sum = (number1,number2)=>number1*number2;
//   console.log(sum(3,4));

  // 
//   const cube = function(number){
//      return number*number*number;
//}
// const cube = number=>number*number*number;

//   console.log(cube(8));

  const sum = function(...number){
    console.log(number);
  }
  sum(2,3,2,5,6);
   sum(2,3,2,5);
    sum(2,3,2);

    let obj1={
      name:"Rohit",
      age:30,
      amount:420,
    }

    function fun({name,amount}){
      console.log(name, amount);
    }
    fun(obj1);