let a = 10; 
let b = 1;

console.log("10"- "10ggg");
// let a=20;
// let a=28;

let personName ;
let msg ="likes apple";
// only two data tyoes string and number

console.log(10=="10"); //===false

// falsecy value undefined.null,null,NaN,emptystring
if ("0"){
    console.log(true);
}
else{
    console.log(false);
}

//  async function data()
// {
//     try{
//        const response = await fetch ("https://jsonplaceholder.typicode.com/users") ;
//        const data = await response.json();
//        console.log(data);
//     } 
//     catch (err){
//     console.log (err);
//     }
// }
// data();


//primitive datatype
const string = "nethra";
const number ="4.44";
const boolean ="true";

//non primitive
//array
const array =["orange","mango",10,"superman"];
console.log(array.length);
console.log(array.push(11));
console.log(array);
console.log(array.pop());
console.log(array);
const content = array.splice(1,3);
console.log(array, content);