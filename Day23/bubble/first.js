const grandfather = document.getElementById('grandfather');
const parent = document.getElementById('parent');
const child = document.getElementById('child');


//event bubbling and event capturing;
child.addEventListener('click',(event)=>{

          // console.log('child Clicked');
          console.log(event.target);
},false)

parent.addEventListener('click',(event)=>{

          // console.log('parent Clicked');
          console.log(event.target);
},true)

grandfather.addEventListener('click',(event)=>{

          // console.log('grandfather Clicked');
          console.log(event.target);
},false)