let user = { id: 1, name: "Alice", age: 25 };
console.log(user.name);
user.email = "alice@mail.com";
user.age = 30;
console.log(user);
delete user.email;
console.log(user);

let users = [
  { id: 1, name: "Alice", age: 25 },
  { id: 2, name: "Bob", age: 30 },
  { id: 3, name: "Charlie", age: 35 }
];

/* const findUserById = (arr, id) => {
    return arr.map((user) => {
      if( user.id === id){
          return user;
      } else {
        return `we dont have ${id} user`
      }
  });  
} */

const findUserById = (arr, id) => {
    const user = arr.find((user) => user.id === id);
    //nullish coalescing operator ??
         //value ?? fallback   
    return user ?? `we don't have user with id ${id}`
}  
console.log(findUserById(users, 4))

function addNewUser(id, name, age){
    if(users.some(u => u.id === id)){
        return `id ${id} is already exist`;
    }
    users.push({id, name,age});
   
     return users;
}
console.log(addNewUser(5, "saju", 26));

function updateProperties(propName, value){
    return users.map((user) => {
   if(user.name === propName) {
         return {...user, age: value}
      } 
      return user;
  });
}
console.log(updateProperties("Bob", 33))

function deleteUser(id){
  /* let filterObj = users.filter((user) => user.id != id);
  return filterObj; */
  let index = users.findIndex((user) => user.id === id);
  if(index === -1) {
    console.log("not found");
    return false;
  }
  let deletedUser = users.splice(index, 1)[0];
  return deletedUser;
}
console.log(deleteUser(10));
console.log(users);

function printAllNames(){
    return users.map((user) => console.log(user.name));
}
printAllNames();

function updateUser(id, body){
 let  getUser= users.find((user) => {
    if(user.id === id){
        user.age = body.age,
        user.name = body.name
    }
 });
 return getUser;
}
updateUser(2, {name: "Barbie", age: 21, email: "abc@gamil.com"});
console.log(users);

//***************UpdateUser*******//
function updateUserTwo(id, body){
   let getUser = users.find((user) => user.id === id);
   //console.log("getUser", getUser, !getUser);

   if(!getUser){
    return "not found"
   }

   //update only the field passed in body
   Object.assign(getUser, body);

   return getUser;
}
console.log(updateUserTwo(2, { name: "Marry", age: 45 }));
console.log(users);

//1. Updating an object (like PATCH in APIs)
//Object.assign(target, ...sources)
/* target → the object you want to update.

sources → one or more objects whose properties will be copied into the target.

It returns the target object after copying. */
let obj = { id: 1, name: "Alice", age: 25 };
Object.assign(obj, {age: 30, email: "abc@gmail.com"}); //Mutating (changes original)
console.log(obj)
//Merging multiple objects
let defaults = { theme: "light", showSidebar: true };
let userPrefs = { theme: "dark" };
let setting = Object.assign({}, defaults, userPrefs);
let settings2 = { ...defaults, ...userPrefs };
console.log(setting); // { theme: "dark", sidebar: true }
console.log(settings2);
//Cloning an object
let copy = Object.assign({}, defaults);
console.log(copy, defaults === copy);

let user2 = { id: 1, name: "Alice" };
let updated = {...user2, age: 23};
console.log(user2);   // { id: 1, name: "Alice" } 
console.log(updated); // { id: 1, name: "Alice", age: 22 }Immutable (new object)


/* 
5. Bonus (Thinking in JSON)

You have this array:

let products = [
  { id: 1, name: "Laptop", price: 600 },
  { id: 2, name: "Phone", price: 300 },
  { id: 3, name: "Tablet", price: 400 }
];


Tasks:
Increase the price of every product by 10%.
Get a new array of only the product names.
Find the most expensive product.
Delete the product with id = 2. */


let products = [
  { id: 1, name: "Laptop", price: 600 },
  { id: 2, name: "Phone", price: 300 },
  { id: 3, name: "Tablet", price: 400 },
  { id: 4, name: "Alexa", price: 2300 }
];

//Increase the price of every product by 10%.
let increasePrice = products.map((prod) => {
    let raiseBy10 = Math.floor(prod.price * 10 / 100);
    return prod.price += raiseBy10
});
console.log(increasePrice);

//Get a new array of only the product names.
let newProdName = products.map((prod) => prod.name);
console.log(newProdName);


//Find the most expensive product.
let getExpensiveProd = () => {
    let maxPrice = products[0];
    for(let prod of products){
        if(prod.price > maxPrice.price){
           maxPrice = prod
        }
    }
    return maxPrice;
};
console.log(getExpensiveProd());

let mostExpensive = products.reduce((max, currentVal) => {
return currentVal.price > max.price ? currentVal : max
})
console.log(mostExpensive , "mostExpensive");

function deleteObj(id){
 /*    let prodNew = products.filter((prod) => prod.id !== id);
    return prodNew; */

    let index = products.findIndex((prod) => prod.id === id);
    if(index === -1){
        return "no such user exist"
    }
    let deletProd = products.splice(index, 1)[0];
    return deletProd;
}
console.log(deleteObj(2));
console.log(products);

