// How to create a object;
const obj={
   0:20,
   1:30,
   2:50,                     
 name:"Rohit",
 account_balance:4000,
 gender:"Male",
 age:30,
 "account_number":231546,
 undefined:30,
 null:"mohan",
}
console.log(obj["undefined"]);
console.log(obj["null"]);


console.log(obj);
console.log(obj["gender"]);
console.log(typeof obj);


const inst={
     insta_id:"Rohit_negi",
     password:"Bhaiya ji_09",                   
}

// console.log(obj.name);
// console.log(obj.account_balance);
// console.log(obj.age);
// console.log(inst["insta_id"]);
// console.log(obj["0"]);
// console.log(obj[1]);
// console.log(obj[2]);
//console.log(obj);

const arr=[20,50,70];
console.log(arr[0]);
console.log(arr.length, obj.name);


const person=new Object();

//property add;
person.name="Rohit";
person.age=80;
person.gender="male";
console.log(person);

//delete;
delete person.age;
console.log(person);

//modify;
person.name="Mohit";
console.log(person);

//third method;
class People{
   constructor(na, ag, gen){
     this.name = na;
     this.age = ag;
     this.gender = gen;
     }
};
let per1 = new People("Rohit", 20, "Male");
let per2 = new People("Garima", 30, "Female");
let per3 = new People("Mohit", 20, "Male");
console.log(per1, per2);

let obj1={
    name:"Rohit",
    age:30,
    Gender:"male",
    account_balance:4000,
};

const arr1 = Object.keys(obj1);
const arr2 = Object.values(obj1);
const arr3 = Object.entries(obj1);
console.log(arr1,arr2,arr3);

//assign use case;
let obj2={a:1, b:2}
let obj3={c:3, d:4}
let obj4={e:5,f:6}

// const obj5 =Object.assign({},obj2,obj3);
// console.log(obj5);

const obj5={...obj2,...obj3,...obj4}
console.log(obj5);
