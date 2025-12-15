let obj ={
  name:"Rohan",
  age:21,
  gender:"male",
  city:"gorakhpur",        
};
//for in loop, i can iterate over  keys in an objects; 
// for(let key in obj)
// {
// console.log(key, obj[key]);
// }

// // object.keys(obj)
// console.log(Object.keys(obj));

let obj2 = Object.create(obj);
obj2.money = 420;
obj2.id = "Rohit";
console.log(obj2);
console.log(obj2.name);

console.log(Object.keys(obj2));
for(let key in obj2)
{
 console.log(key);
}