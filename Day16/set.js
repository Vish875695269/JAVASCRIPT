// let arr = [10,20,30,40,50];
// set is unique value;

const set1 = new Set();
set1.add(4);
set1.add(15);
set1.add(12);
set1.add(20);
set1.add("Rohit");
// console.log(set1);
set1.delete(12);
console.log(set1);
// console.log(set1.size);


//ceating unique instagram id ;
const user_id= new Set(["rohit_negi09","mohit_053","sumit_12"]);
let new_user="rohit_negi09";
console.log(user_id.has(new_user));
user_id.clear();
console.log(user_id);



// converting set into array;
let arr = [10,30,20,10,40,50,30];
const set2 = new Set(arr);
arr = [...set2];
console.log(arr);

// Union of two set;
let set3 = new Set([10,20,30,40,50]);
let set4 = new Set([10,20,70,80]);

let set5 = new Set([...set3,...set4]);
console.log(set5);


// Intersection of tweo sets;
const result = new Set([...set3].filter((num)=>set4.has(num)));

console.log(result);

// iterate over loops;
for(let value of set4)
          console.log(set4);

// for each 
set4.forEach((value)=>console.log(value));


