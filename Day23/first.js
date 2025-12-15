// const red= document.getElementById('red');
// const blue= document.getElementById('blue');
// const grenn= document.getElementById('green');
// const purple= document.getElementById('purple');
// const orange= document.getElementById('orange');
// const body = document.body;

// red.addEventListener('click', ()=>{
//        body.style.backgroundColor = 'red';   
// })

// blue.addEventListener('click', ()=>{
//        body.style.backgroundColor = 'blue';   
// })

// green.addEventListener('click', ()=>{
//        body.style.backgroundColor = 'green';   
// })

// purple.addEventListener('click', ()=>{
//        body.style.backgroundColor = 'purple';   
// })

// orange.addEventListener('click', ()=>{
//        body.style.backgroundColor = 'orange';   
// })

// const buttons = document.querySelectorAll('button');
// const body = document.body;


// buttons.forEach((button)=>{

//     button.addEventListener('click', ()=>{
// //      console.log(button.id);   
//       body.style.backgroundColor = button.id;
//     })         
// })


const root = document.getElementById('root');

root.addEventListener('click',(event)=>{
    if(event.target.tagName ==='BUTTON');
    document.body.style.backgroundColor = event.target.id;
})