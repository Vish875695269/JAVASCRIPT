// const d=new Date();
// console.log(d.toDateString());
// console.log(d.toString());
// console.log(d.toISOString());

// console.log(typeof d);
// console.log(d.getDate());
// console.log(d.getDay());
// // Sun, Mon, Tue, Wed,Thu, Fri, Sat;
// //  0,  1, 2, 3, 4, 5, 6
// console.log(d.getMonth());
// // Jan, feb, Mar;
// // 0, 1, 2, 3;
// console.log(d.getFullYear());
// console.log(d.getMilliseconds());
// console.log(d.getMinutes());
// console.log(d.getTime());

// const now=Date.now();
// console.log(now);

//Number:0Based start;
//String:1 based start;

// const d=new Date("2022-10-26T10:10:10");
// //Year/Months/date/Hours/Minutes/Second/Millisecond;
// const date=new Date(2024,4,28);
// console.log(date);
// console.log(date.toDateString())

// const d=new Date();
// d.setDate(22);
// d.setFullYear(2025);
// d.setMonth(6);
// console.log(d.toDateString());

// //Date Calculation;
// const date1=new Date();
// const date2=new Date(2025-6-22);

// console.log(date1-date2);

//Countdown Timer;
//Day,Hours,Minutes, Second,Millisecond;
const date1 = new Date();
const date2 = new Date("2028-07-14T00:00:00");

const date = date2-date1;
const days = Math.floor(date/(1000*60*60*24));
const hours = Math.floor((date/(1000*60*60))%24);
const Minutes = Math.floor((date/(1000*60))%60);
const Second = Math.floor((date/(1000))%60);
console.log(days);
console.log(hours); 
console.log(Minutes);
console.log(Second);

console.log(`Olympics CountDown Timer:Days:${days} Hours:${hours} Minutes:${Minutes} Second:${Second}`);