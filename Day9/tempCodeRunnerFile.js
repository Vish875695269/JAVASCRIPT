const d=new Date();
console.log(d.toDateString());
console.log(d.toString());
console.log(d.toISOString());

console.log(typeof d);
console.log(d.getDate());
console.log(d.getDay());
// Sun, Mon, Tue, Wed,Thu, Fri, Sat;
//  0,  1, 2, 3, 4, 5, 6
console.log(d.getMonth());
// Jan, feb, Mar;
// 0, 1, 2, 3;
console.log(d.getFullYear());
console.log(d.getMilliseconds());
console.log(d.getMinutes());
console.log(d.getTime());

const now=Date.now();
console.log(now);