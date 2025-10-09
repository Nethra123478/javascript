// let a = 10; 
// let b = 1;

// console.log("10"- "10ggg");
// // let a=20;
// // let a=28;

// let personName ;
// let msg ="likes apple";
// // only two data tyoes string and number

// console.log(10=="10"); //===false

// // falsecy value undefined.null,null,NaN,emptystring
// if ("0"){
//     console.log(true);
// }
// else{
//     console.log(false);
// }

// //  async function data()
// // {
// //     try{
// //        const response = await fetch ("https://jsonplaceholder.typicode.com/users") ;
// //        const data = await response.json();
// //        console.log(data);
// //     } 
// //     catch (err){
// //     console.log (err);
// //     }
// // }
// // data();


// //primitive datatype
// const string = "nethra";
// const number ="4.44";
// const boolean ="true";

// //non primitive
// //array
// const array =["orange","mango",10,"superman"];
// console.log(array.length);
// console.log(array.push(11));
// console.log(array);
// console.log(array.pop());
// console.log(array);
// const content = array.splice(1,3);
// console.log(array, content);

// //objects
//  const user={
//     name:"nethra",
//     email:"nethra@gmail.com",
//     city:"cbe"
//  }
//  console.log(user);
 
//  //array of objects
//  const user1=[
//     {id:1,name:"nethra"},
//     {id:2,name:"swathi"},
//     {id:3,name:"sara"}
//  ]
// console.log(user1);
// console.log(user1[0].name);
// console.log(user1.name);
//     user1.forEach(user=>{
//         console.log(user.name);
//     });
 
//     //nested objects
//     const company={
//         name:"Tech solution",
//         address:{
//             street:"123 Main  St",
//             City:"Metropolitan",
//         },
//         }
        
//         console.log(company);
//         console.log(company.address.city);

//         //nested array objects
//         const department=[
//             {
//                 id:1,
//                 department:"IT",
//                 strength:[
//                     {id:1,name:"roja"},
//                     {id:2,name:"raja"}
                    
                    
//                 ]
//             }
//         ]


//         let score = 90;
//         if (score >= 90){
//             console.log("Grade: A");
//         }
//     else if (score >= 80){
//         console.log("Grade: B");
//     }
//      else if (score >= 70){
//         console.log("Grade: C");
//     }
//     else{
//         console.log("Grade:D");
//     }

//     //
//     let day = 4;
//     switch(day){
//         case 1:
//             console.log("Monday");
//             break;
//         case 2:
//             console.log("Tuesdayy");
//             break;
//         case 3:
//             console.log("Wednesday");
//             break;
//         case 4:
//             console.log("Thursday");
//             break;
//         case 5:
//             console.log("Friday");
//             break;
//     }

// //string & str methods
// let message="Hello welcome to javascript";
// console.log(message);
// console.log("Length:" + message.length);
// console.log("uppercase:"+message.toUpperCase());
// console.log("lowercase:"+message.toLowerCase());
// console.log("Includes 'javascript':"+message.includes("Javascript"));
// console.log("substring(7,14):"+message.substring(7,14));
// console.log("split by space:"+message.split(" "));
// console.log("Replacing:"+message.replace("javascript","js"));
// console.log("char at index 5"+message.charAt(5));
// console.log("Last index od 'o"+message.lastIndexOf("o"));
// console.log("index od 'welcome' "+message.indexOf("welcome"));
// console.log("starts with 'Hello'"+message.trim().startsWith("Hello"));
// console.log("Ends with 'JavaScript'"+message.trim().endsWith("JavaScript"));

// //object
// const obj ={fruits:"apple",
// qty:10,
// };
// // console.log(obj);
// // // console.log(obj["fruits"]);
// // console.log(obj.qty);
// obj.isGood =true;
// console.log(obj.test);

// const sara =[10,20];
// const nethra=sara;
// nethra[2]="penguin";
// console.log(sara);
// // if(sara==nethra){
// //     console.log(true);
// // }
// // else{
// //     console.log(false);
// // }
// // car("Thar")
// //functions
// function car(name)
// {
// const isString = typeof name;
// if(isString=="string")
// console.log("car name:"+name);

//     else{
// console.log("Kindly enter only string");

//     }
// }

// car("10");

// // const num1 =prompt("enter the number");
// // const num2 =prompt("enter the number");
// // const num3=num1+num2;
// // console.log(parseInt(num3));
// //es 6 syntax
// const arr = [20,"Mango",true,45,70];
// const arr2=[...arr,10];
// //rest
// function retfunction(a,b)
// {
//     console.log(a);

// }

// retfunction (10,20,30);

//
// const test ={
//     name: "nethra",
//     isGood:true,
// };
// console.log(test);

const array =["zero","one","two","three"];

array [4]="penguin";
// console.log(array[3]);
//for loop
// for(let i =0;i<=array.length;i++)
// {
//     console.log(array[i]);
// }

// arrow function
const arrow =(num1,num2)=>{
    num1+num2;
};

//use instead of loop
array.map((single)=>
console.log(single ));
//<----> method call.---->function mean no .//
//function inside function for loop concept
array.map(function(single){
console.log(single);
});