// Chapter no 3

// let age = 15;
// alert(`I am ${age} years old \n`);

// let visitedSite = 14;
// document.writeln(`You have visited this site ${visitedSite} times.\n`);

// let birthYear = 1990;
// document.writeln(`My birth year is ${birthYear}.\n`);

// let visitorName = "John";
// let productTitle = "T-shirt";
// let quantityShirts = 5;
// document.writeln(`${visitorName} ordered ${quantityShirts} ${productTitle} on XYZ Clothing store`);


// Chapter no 4
// problem no 1
// let name1 = "Ifra", age = 23, trainer = "web and app";
// problem 2
// legal
// let name
// let myName
// let name123
// let $a
// let my_name
// illegal
// let 1name
// let @abc 
// let var
// let my name
// let my_name
// let my_name

// Chapter no 5
// problem 1
// let num1 = 2;
// let num2 = 3;
// let result = num1 + num2;
// document.writeln(`Sum of ${num1} and ${num2} is ${result}.`);

// problem 2
// let num1 = 20;
// let num2 = 3;
// let result = num1 - num2;
// document.writeln(`Subtraction of ${num1} and ${num2} is ${result}.`);
// problem 3
// let num1 = 20;
// let num2 = 3;
// let result = num1 * num2;
// document.writeln(`Multiply of ${num1} and ${num2} is ${result}.`);
// problem 4
// let num1 = 20;
// let num2 = 3;
// let result = num1 / num2;
// document.writeln(`Division of ${num1} and ${num2} is ${result}.`);
// problem 5
// let num1 = 20;
// let num2 = 3;
// let result = num1 % num2;
// document.writeln(`Modulus of ${num1} and ${num2} is ${result}.`);
// problem 6
// let a ;
// let a =5;
// let num = 5
// let b = ++a;
// let c = ++a + 7;
// let d = --c;
// let result = a/b;
// console.log(result);
// document.writeln(`Variable after variable declaration is ${a}.<br/> Initial value:${a}.<br/>Value after decreament is:${b} <br/> Value after addition is: ${c}.`);
// problem 7
// let  ticket_price = 600;
// let no_tickets = 5;
// let result =  ticket_price*no_tickets;
// document.writeln(`Total cost to buy ${no_tickets} to a movie is ${result}PKR`);
// problem 8
// let table = 4;
// table =90;

// document.writeln(`<h1>Table of ${table} </h1><br/> ${table}  *1 = ${table*1} <br> ${table}*2 = ${table*2} <br> ${table}*3 = ${table*3} <br>  ${table}*4 = ${table*4} <br>` );
// Table of 4
//  4*1=4 
//  4*2=8
// problem no 9
// let celsiusTemp = 30;
// let toFahrenheit = (celsiusTemp * 9/5) + 32;
// console.log(`${celsiusTemp}°C is ${toFahrenheit}°F`);
// let fahrenheitTemp = 86;    
// let toCelsius = (fahrenheitTemp - 32) * 5/9;
// console.log(`${fahrenheitTemp}°F is ${toCelsius}°C`);
// problem no 10
// a. Price of item 1
// const priceItem1 = 650;

// b. Price of item 2
// const priceItem2 = 100;

// c. Ordered quantity of item 1
// const quantityItem1 = 3;

// d. Ordered Quantity of item 2
// const quantityItem2 = 7;

// e. Shipping charges
// const shippingCharges = 100;

// Compute the total cost
// const totalItem1 = priceItem1 * quantityItem1;
// const totalItem2 = priceItem2 * quantityItem2;
// const totalCost = totalItem1 + totalItem2 + shippingCharges;

// // Show the receipt in the browser console
// console.log(`Price of item 1: ${priceItem1}`);
// console.log(`Quantity of item 1: ${quantityItem1}`);
// console.log(`Price of item 2: ${priceItem2}`);
// console.log(`Quantity of item 2: ${quantityItem2}`);
// console.log(`Shipping Charges: ${shippingCharges}`);
// Problem no 10
// let total_marks = 900;
// let marks_obtained = prompt("Enter marks obtained?");
// document.writeln(`Total Marks:${total_marks}<br/> Marks obtained:${marks_obtained}<br/>Percentage:${marks_obtained/total_marks*100}`);
// Problem no 11
// let US_dollars = 10;
// let Saudi_riyals = 25;
// document.writeln(`Total Currency in PKR = ${US_dollars*104.80 + Saudi_riyals*28}`);
// Problem no 12
// let num = 5
// let result = (num+5)*10/2;
// console.log(result);
// Problem no 13
// let current_year = 2026;
// let birth_year = prompt("Enter your birth year")
// let age = current_year-birth_year;
// document.writeln(`Current Birth Year:${current_year} <br/> Birth Year:${birth_year} <br/> Your age: ${age} or ${age-1}`);
// Problem no 13
// let radius = 20;
// let pi = 3.142;
// let  Circumference_of_a_circle = `${2*pi*radius}`;
// let area_of_a_circle = Circumference_of_a_circle**2;
// console.log(`The circumference of the circle: ${Circumference_of_a_circle}`);
// Problem no 13
// let fav_snacks = "chips";
// let current_age = 15;
// let max_age =  80;
// let ast_amount = 2;
// let total = max_age*ast_amount*current_age;
// document.writeln(`<h1>The Life Time Supply Calculator</h1> <br\>Favorite snacks = ${fav_snacks} <br/> You will need 
// ${total} to last you until the ripe old age of ${max_age}`);
// Chapter 6-11
// Problem no 1
// let x = 5;
// x++;
// console.log(x); // 6

// let y = 10;
// y--;
// console.log(y); // 9

// let z = 10;
// z--;
// console.log(z); // 9
// 
// let a = 3; 
// let b = --a; // 2
// console.log(a, b++); // 2 2
// console.log(a++, ++b); // 2 3
// console.log(--a, b--); // 1 2 
// console.log(++a, --b); // 3 1

// let c = 3;
// let d = c++;
// console.log(c, d); // 4 3

// let e = 5;
// let f = e++ + ++e;
// console.log(e, f); // 7 12

// let n = 7;
// console.log(n++); // 7
// console.log(++n); // 9

// let m = 10;
// let result = m-- - --m;
// console.log(m, result); //  8 2
