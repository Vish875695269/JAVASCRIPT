let obj={
   name:"Rohit",
   age:10,
   orange:1,
}

let curr = "apple";
obj["apple"]++;

if(obj.hasOwnProperty(curr))
obj[curr]++;
 else
obj[curr]=1;

console.log(obj);