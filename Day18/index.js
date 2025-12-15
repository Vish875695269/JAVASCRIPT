let a = 10;
const b =20;
var c = 20;

console.log(this===window);
console.log(this.c);

greet: ()=>{
   console.log(this);       
}
greet();
window.greet();



const obj={
   name:"Rohit",
   age:20,
   meet:function()
   {
    console.log(this.name);
   }
}
obj.meet();
