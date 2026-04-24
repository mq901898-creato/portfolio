// // // /////////////////////////LOOPS///////////////////////

// // // //FOR LOOP
// // //  for(let i=0; i<5; i++){
// // //     console.log(i);
// // //  }    


// // // //WHILE LOOP
// // //  let j=0;
// // //     while(j<5){ 
// // //         console.log(j);
// // //         j++;
// // //     }


// // // //DO WHILE LOOP
// // // // 1. Example 1
// // //  let answer = "";
// // //  do{
// // //     answer = prompt("Do you want to continue? (Yes/No)");
// // //      console.log("The answer is " + answer);
// // //  }while(answer !== "yes");

// // //  // 2. Example 2
// // let secret  = 5;
// // let guess;
// // do{
// //     guess = parseInt(prompt("Guess the secret number between 1 and 10:"));
// //     if(guess === secret){
// //         alert("Congratulations! You guessed the secret number.");
// //     } else{
// //         console.log("Wrong guess. Try again!");
// //     }
// // }while(guess !== secret);

// // // FOR OF LOOP
// // // let str = "Mubashir Qureshi";
// // // for(let i of str){
// // //     console.log(i);  
// // // }
// // // console.log(str.length); /// to get length we use .length

// // //  FOR IN LOOP

// // let  data= [
// //   {
// //     name: "Mubashir",
// //     age: 25,
// //     city: "Karachi"
// //   },
// //   {
// //     name: "Ali",
// //     age: 30,
// //     city: "Lahore"
// //   },
// //   {
// //     name: "Sara",
// //     age: 28,
// //     city: "Islamabad"
// //   },
// //   {
// //     name: "Ayesha",
// //     age: 22,
// //     city: "Peshawar"
// //   }
// // ]

// // for(let i = 0; i < data.length; i++){
// //     for(let key in data[i]){
// //         console.log(key + ":" + data[i][key]);
// //     }
// //     console.log("------------------------------------------------------------");
    
// // }
//     console.log("-----------------------------even Number -----------------");
    
// /// all even numbers from 0 to 100
// // for(let i= 0; i<100; i++){
// //     if (i % 2 === 0){
// //         console.log("Even number" + i);
// //     }
// // }
// // console.log("----------------------- odd numbers ------------------------");
// // /// all odd numbers from 0 to 100
// // for(let i= 0; i<100; i++){
// //     if (i % 2 !== 0){
// //         console.log("Odd number" + i);
// //     }
// // }
// // console.log("---------------------------------------------------------");

// /// write usename with @ and lenght of name 
// let name = prompt(" Enter Your name")
// console.log(`@${name}${name.length}`);
