const arr=[2,35,1,8,9,"Rohit",true,8];
// console.log(arr);
// console.log(arr.length);
// console.log(arr[5]);
// console.log(arr.at(-2));

// const newarr= structuredClone(arr);
// console.log(newarr==arr);

// //push, add the  elements in arr;
// arr.push(30);
// arr.push(50);
// console.log(arr);

// //pop, pop the last element from arr;
// arr.pop();
// arr.pop();
// arr.pop();
// console.log(arr);

// // unshift, add elements at the start;
// arr.unshift(10);
// arr.unshift(30);
// console.log(arr);

// //shift, delete element frome start;
// arr.shift();
// console.log(arr);

// //delete operation;
// delete arr[0];
// console.log(arr);

// console.log(arr);
// console.log(arr.indexOf(8));
// console.log(arr.lastIndexOf(8));
// console.log(arr.includes(1));

//slice;
// console.log(arr);
// console.log(arr.slice(2,5));

//splice;
// console.log(arr);
// let newsplice=arr.splice(2,5);
// console.log(newsplice);
// console.log(arr);

//splice(starting_index, total_elements_delete, add values );
// arr.splice(2,3,"Money", 90);
// console.log(arr);

// console.log(arr.toString());
// console.log(arr.join(" "));

// //concatination;
// let arr1=[2,35,6,89,45];
// let arr2=[3,5,6,2,4];
// let arr4=[2,5,6,8,9,7];
// // let arr3=arr1.concat(arr2,arr4);
// // console.log(arr3);
// arr1.push(arr2);
// console.log(arr1);
// console.log(arr[1]);

// 2D Array;
let arr5=[1,2,3,4,5,6,7,8,9];
let arr2d=[[1,2,3,],[4,5,6],[7,8,9]];
// console.log(arr2d);
// console.log(arr2d[2][0]);
let newarr=arr2d.flat(Infinity);
console.log(newarr);

let abc=[2,1,4,6];
console.log(Array.isArray(abc));

let ac=new Array(10);
console.log(ac.length);
