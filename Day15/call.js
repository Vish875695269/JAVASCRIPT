// call back function;
function names(fun){
   console.log("Hello i am name");  
   fun();     
}


// names(function greet(){
//    console.log("I am call back function");       
// });

// names(()=>{
//    console.log("I am call back function");       
// });

function fetchdata(){
     console.log("I am fetching data");     
}

setInterval(fetchdata,5000);