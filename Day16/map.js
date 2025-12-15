// const map1 = new Map();
// map1.set("Rohit",45);
// map1.set(20,"Mohan");
// map1.set(3,90);

// map1.delete(3);
// console.log(map1.has("Rohit",45));
// console.log(map1.size);
// map1.clear();
// console.log(map1);



//second method to create map;
const map2 = new Map([[4,"Rohit"], [50,"Rohan"],["Hello",45]]);

for(let [key,value] of map2)
    console.log(key,value);
