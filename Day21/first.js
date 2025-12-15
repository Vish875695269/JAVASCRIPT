// <li>Ts<li>


//**********Created an Element*************//

// function attach(content){
// const element = document.createElement('li');
// element.innerHTML = content;

// const element2 = document.createElement('li');
// element2.innerHTML = content+"V2.O";

// const parent = document.getElementById("root");
// //parent.append(element);
// parent.append(element,element2);
// };

// attach("TS");
// attach("React");
// attach("Node");



//************TextNode************//

//const element = document.createTextNode("Hello Coder Army");

//const parent = document.getElementById("root");
//parent.append(element);


//***************Attribute Node***************//

// const element = document.createAttribute("id")
// element.value = "first";

// const curr_list = document.querySelector('li');
// curr_list.setAttributeNode(element);


//access to second list
// const parent = document.getElementById("root");
// parent.children[1].setAttributeNode(element);




//*******Access Attribute of a element********//


// const element = document.getElementById("root");
// // console.log(element.getAttribute("style"));
// element.setAttribute("custom", "20");
// element.setAttribute("class", "Rohan");
// element.removeAttribute("custom");


//***********Adds Node to the DOM********//


//const parent = document.getElementById("root");
//const element = document.createElement('li')

//element.innerHTML = "Ts";

// parent.prepend(element);
// parent.append(element);

// const child2 = parent.children[1];
// parent.insertBefore(element,child2);

// parent.replaceChild(element,child2);


const parent = document.getElementById("root");
// parent.innerHTML += "<li>TS</li>";

const element = document.createElement("div");
element.innerHTML = "Hello Coder Army";

parent.insertAdjacentElement("afterbegin",element);

const element =document.querySelector("li");
element.remove();


