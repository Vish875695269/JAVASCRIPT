// // primitive data types;

//  const num=10;
//  console.log(num);

//  // Non-primitive data types;
//  const obj1={
//    id:10,
//    bal:2000,                     
//  }

//  obj.id=11;
//  console.log(obj);

//  let obj2={
//   id:20,
//  money:2000,
//  };
 
//string in js 
let str1="Hello World!";
let str2='Coder Army';
let str3=`Good morning`;

let price=50;

console.log(`price of the tomato ${price} ,get is asap`);
console.log(str1, str2, str3);

let s1="Hello";
let s2=`Coder army`;
 let s3=s1+s2;
console.log(s3);
console.log(s3.length);

//"Hello Coder Army";
console.log('"Hello Coder Army"');

//'hello Coder Army';
console.log("'Hello Coder Army'");

let message="The World is Only Controlled By Money.\nAnd Power";
console.log(message);

//escape character;
comment="The World is Only Controlled By Money.\\nAnd Power";
console.log(comment);

let special="Rohit";
console.log(special[0]);
console.log(special.charAt(3));

//to lowercase;
//to uppercase;
console.log(special.toLowerCase());
let strtemp=special.toUpperCase();
console.log(strtemp);
console.log(special);


//Searching in Strings;
let hero="Hello Coder Army Coder";
console.log(hero.indexOf("Coder"));
console.log(hero.lastIndexOf("Coder"));
console.log(hero.indexOf("coder"));
console.log(hero.includes("Coder"));

//Extracting Substring;
let newstring="HeloDon";
console.log(newstring.slice(0,3));
console.log(newstring.substring(0,4));
console.log(newstring.slice(-6,5));

//Replacing String;
let str10="Hello ji Kise ho ji" ;
console.log(str10.replace("ji","Rohit"));
console.log(str10.replaceAll("ji","Rohit"));

//Representing in array;
let str11="money! honey! Sunny! Funny";
console.log(str11.split("! "));

//Removing space in string;
let str12=" Hello ji "
console.log(str12.length);
console.log(str12.trim().length);

//New way to create a string;
let lateststring=new String("Hello Coder Army");
console.log(lateststring);
console.log( typeof lateststring);






