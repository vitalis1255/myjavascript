/*Chapter 4:
Logic Statements:
 Logical statements allow us to make
multiple paths in our code. Depending on the outcome of a certain
expression, we will follow one code path or another. 
They are:
1.if and if else statements.
2. else if statement
3.switch statement.
4. conditional ternary operator.*/

/*if and if else statements: we use if and if else statements to make decisions in our code in JavaScript.
It looks like this:
if *some condition is true*, 
    then *a certain action will happen*, 
else
    *another action will happen* */
let rains = true;
if (rains){
    console.log("Take your umbrella");
}else{
    console.log("Go without umbrella");
}

/*If the age is below 18, log to the console that
access is denied, otherwise log to the console that the person is allowed to
come in: */
let age = 18;
if (age < 18){
    console.log("Access denied");
}else{
    console.log("Access accepted");
}

let hobby = "dancing";
if (hobby == "dancing"){
    console.log("Coding is cool");
}else{
    console.log("Can you teach me?");
}

let variable = true;
if (variable){
    console.log("True");
    if (!variable){
        console.log("False");
    }else{
        console.log("Execute again");
    }
}else{
    console.log("Exists");
}

/*else if statements:
A variation of the if statement is an if statement with multiple else if
blocks. This means you can have multiple else if statements after if statement. Its template:
If *a value falls into a certain category*, 
  then *a certain action will happen*, 
else if *the value falls into a different category than the previous statement*, 
    then *a certain action will happen*, 
else if *the value falls into a different category than either of the previous brackets*, 
then *a certain action will happen* 

For example, take this statement, to determine what the ticket price should
be. If a person is younger than 3, then access is free, else if a person is older
than 3 and younger than 12, then access is 5 dollars, else if a person is older
than 12 and younger than 65, then access is 10 dollars, else if a person is 65
or older, then access is 7 dollars:
*/
let age1 = 10;
let cost = 0;
let message;
if (age1 < 3){
    cost = 0;
    message = "Access is free";
}else if (age1 >= 3 && age1 < 12){
    cost = 5;
    message = "Access is $5";
}else if (age1 >= 12 && age1 < 65){
    cost = 10;
    message = "Access is $10";
}else if (age1 == 65 || age1 > 65){
    cost = 7;
    message = "Access is $7";
}
console.log(message);
console.log("Your Total cost: " + cost);
