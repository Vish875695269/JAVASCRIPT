document.body.addEventListener('click', (event)=>{

          const circle = document.createElement('div');
          circle.className = 'circle';
          circle.textContent = "HI";

         const x= event.clientX;
         const y= event.clientY;
         
         circle.style.left = `${x-25}px`;
         circle.style.top = `${y-25}px`;


          const color = ["red","green","orange","yello","puple","white","blue"]
          circle.style.background = color[Math.floor(Math.random()*color.length)];

          const message = ["HI","Welcome","Good Morning","Thankyou","Hello","Cheers","India is Great"]
          circle.textContent = message[Math.floor(Math.random()*message.length)];

          document.body.appendChild(circle);

          setTimeout(()=>{
          circle.remove();
          } ,5000)
})