// call back hell ;


// callback function;
function fetchuser(callback){
 console.log("fetching user details....")
 setTimeout(()=>{
          console.log("Data fetched succesfully");
          const obj ={
            name : "Rohit",
            age :20,
            city:Delhi,
          }
           //data fetch from backend;
         callback(obj);
 },2000)
}

function edit(obj){
          console.log(`edit ${obj.name} of the user`);
}

function printAge(obj){
          console.log(`user ${obj.age}`);
}
fetchuser(greet);
fetchuser(meet);
