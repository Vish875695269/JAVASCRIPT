// let user= {
//  name:"Rohit",
//  age:30,         
// }

// Object.defineProperty(user, 'name',{
//     writable:false,                
//           });
//           user.name ="mohit",
// console.log(Object.getOwnPropertyDescriptor(user, "name"))



// for of loop in js;
// const arr =[10,20,30,40,50];
// for(let value of arr)
// {
//      console.log(value);     
// }

// let str = "Rohit is a good boys";
// for(let value of str)
// {
//     console.log(value);      
// }


// don't use for of loop in an object;
// const obj={
//      2:5,
//      1:3,
//      name:"Rohit",
//      age:30,
//      gender:"male",     
// }

// console.log(obj);
//  for(let value of obj)
//  {
//    console.log(value);        
// }

// for(let value of Object.values (obj))
// {
//           console.log(value);
// }

// ForEach 
// let arr = [10,20,30,40,50];

// function greet(num){
//   console.log(num);
// }
// arr.forEach(greet);
// arr.forEach((num,index,a)=>{
// a[index]=num*2;
// });
// console.log(arr);



// filter 
//  let arr = [10,22,33,41,50];
//  const result = arr.filter((num)=>num%2==0);    
//  console.log(result);


// const student=[
//      {name:"Rohan",age:20,marks:90},    
//       {name:"Mohan",age:21,marks:77}, 
//        {name:"Darshan",age:24,marks:80},  
//         {name:"Sahil",age:22,marks:89}, 
// ]
// // const result = student.filter((obj)=>obj.marks>80);
// const result = student.filter(({marks})=>marks>80);
// console.log(result);

// const arr = [1,2,3,4,5];
// const result = arr.map((num,index)=>num*index);
// console.log(result);




//reduce  function;
