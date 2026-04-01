'use strict'



let x = 10;

let y = x +30 ;


if(x >= 50 && x<=1400 ){
    console.log('X is greater than 50');
}else{
    
    console.log('X is less than 50');
    
}
                   
let salaries = [7000,900,1800,8989,45623,12345,789795];


let sum = 0;
//repetition 
for(let i=0;i< salaries.length;i++){

     sum = sum + salaries[i];
    
}


console.log("No Of Emp = ",salaries.length);
console.log("sum of Salaries = ",sum);
console.log(x);





