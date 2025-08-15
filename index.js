//! 1- Write a program that allow to user enter number then printit .
// var num = console.log(+window.prompt("Enter a number:"));




//! 2- Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no.
// var num = +window.prompt("Enter a number:")

// if (num % 3 === 0) {
//     console.log('Yes');
// }
// else {
//     console.log('No');
// }



//! 3- Write a program that allows the user to insert 2 integers then print the max .
// var num1 = +window.prompt('Enter the First Number')
// var num2 = +window.prompt('Enter the Sec Number')

// if (num1 > num2) {
//     console.log (num1)
// }else if ( num1 < num2) {
//     console.log (num2)
// }else{
//     console.log('Numbers r equal')
// }



//! 4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.
// var num = +window.prompt('Enter a number')

// if (num < 0) {
//     console.log('Negative')
// } else if (num === 0) {
//     console.log('Zero');
// } else {
//     console.log('Positive');
// }



//! 5- Write a program that take 3 integers from user then print the max element and the min element.
// var num1 = +window.prompt('Enter the 1st number')
// var num2 = +window.prompt('Enter the sec number')
// var num3 = +window.prompt('Enter the 3rd number')

// var maxNum = num1
// var minNum = num1

// if (num1 < num2) {
//     maxNum = num2
// }
// if (num1 < num3) {
//     maxNum = num3
// }
// if (num1 > num2) {
//     maxNum = num2
// }
// if (num1 > num3) {
//     maxNum = num3
// }

// console.log('Max Element' + maxNum);
// console.log('Min Element' + minNum);




//! 6- Write a program that allows the user to insert integer number then check If a number is oven or odd.
// var num = +window.prompt('Enter a number')

// if (num % 2 === 0) {
//     console.log('Even');
// }else if (num % 2 === 1) {
//     console.log('Odd');
// }else {
//     console.log('Please enter a valid number ' );
// }


//! 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant
// var char = window.prompt('Enter a char')

// if
//     (char === 'A' | char === 'a' | char === 'E' | char === 'e'
//     | char === 'I' | char === 'i' | char === 'O' | char === 'o'
//      | char === 'U' | char === 'u' | char === 'Y' | char === 'y') {
//     console.log('Vowel');
// } else {
//     console.log('Consonant');
// }




//!  9- Write a programthat allows user to insert integer then print all numbers between1 to that’s number.
// var num = +window.prompt('Enter a number')

// for (var i = 1; i <= num; i++) {
//     console.log(i);
// }


//! 10- Write a program that allows userto insert integer then print a multiplication table up to 12.
// var num = +window.prompt('Enter a number')

// for (  i = 1    ;   i  <  13  ;  i++ ) {

//     console.log(num * i);
// }



//! 11- Write a program that allows to user to insert number then print all even numbers between 1 to this number.
// var num = +window.prompt('Enter a number')

// for (var i = 1 ; i <= num ; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }


//! 12- Write a program that take two integers then print the power.
// var num1 = +window.prompt('Enter the First Number')
// var num2 = +window.prompt('Enter the Sec Number')
// var result = 1
// for (var i = 0 ; i < num2 ; i++) {
//     result *= num1 
//     }
//     console.log(result);




//! 12- Write a program to enter marks of five subjects and calculate total, average and percentage.
// var sub1 = +window.prompt('Enter the mark of the 1st subject')
// var sub2 = +window.prompt('Enter the mark of the 2nd subject')
// var sub3 = +window.prompt('Enter the mark of the 3rd subject')
// var sub4 = +window.prompt('Enter the mark of the 4th subject')
// var sub5 = +window.prompt('Enter the mark of the 5th subject')

// var totalDegree = 500
// var totalSub = sub1 + sub2 + sub3 + sub4 + sub5

// var percentage = (totalSub / totalDegree) * 100

// console.log('Total Marks = ' + totalSub );
// console.log( 'Average Marks = ' + percentage);
// console.log( 'percentage = ' + percentage + '%');



//! 13-Write a program to input month number and print number of days in that month.
// var monthNum = +window.prompt('Enter a month number')

// switch (monthNum) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         console.log('Day in month ' + monthNum + ' = 31');
//         break;

//     case 2:
//         console.log('Day in month ' + monthNum + ' = 28');
//         break;

//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         console.log('Day in month ' + monthNum + ' = 30');
//         break;

//     default:
//         console.log('Please enter a valid month number');
//         break;
// }


//! 14-Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer , Find percentage and grade.
// var physicsSub = +window.prompt('Enter the Physics mark')
// var chemistrySub = +window.prompt('Enter the Chemistry mark')
// var biologysSub = +window.prompt('Enter the Biology mark')
// var mathematicsSub = +window.prompt('Enter the Mathematics mark')
// var computerSub = +window.prompt('Enter the Computer mark')

// var totalDegree = 500
// var totalSubMarks = physicsSub + chemistrySub + biologysSub + mathematicsSub + computerSub

// var marksPercentage = (totalSubMarks / totalDegree) * 100

// var grade

// switch (true) {
//     case  100 <= marksPercentage >= 90:
//        grade = 'Grade A'
//         break;

//     case 90 < marksPercentage >= 80:
//        grade = 'Grade B'
//         break;

//     case 80 < marksPercentage >= 70:
//        grade = 'Grade C'
//         break;

//     case 70 < marksPercentage >= 60:
//        grade = 'Grade D'
//         break;

//     case 60 < marksPercentage >= 40:
//        grade = 'Grade E'
//         break;

//     case  marksPercentage < 40:
//        grade = 'Grade F'
//         break;


//     default:
//         console.log('Enter a valid Marks');
//         break;
// }
// console.log( 'Your Degree = ' + marksPercentage + '% ' + grade  );


//! 15- Write a program to print total number of days in month . 
// var monthNum = +window.prompt('Enter a month number')

// switch (monthNum) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         console.log('Day in month ' + monthNum + ' = 31');
//         break;

//     case 2:
//         console.log('Day in month ' + monthNum + ' = 28');
//         break;

//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         console.log('Day in month ' + monthNum + ' = 30');
//         break;

//     default:
//         console.log('Please enter a valid month number');
//         break;
// }


//! 16- Write a program to check whether an alphabet is vowel or consonant .
// var char = window.prompt('Enter a char')

// switch (char) {
//     case 'A':
//     case 'a':
//     case 'E':
//     case 'e':
//     case 'I':
//     case 'i':
//     case 'O':
//     case 'o':
//     case 'U':
//     case 'u':
//     case 'Y':
//     case 'y':
//     console.log('Vowel');        
//         break;

//     default:
//         console.log('Consonant');
//         break;
// }


//! 17- Write a program to find maximum between two numbers .
// var num1 = +window.prompt('Enter the 1st number')
// var num2 = +window.prompt('Enter the 2nd number')

// switch (num1 > num2) {
//     case true :
//        console.log(num1);

//         break;
//     case false : 
//     switch (num1 < num2) {
//         case true:
//             console.log(num2);
//             break;

//         default:
//             console.log('Enter a diff numbers');
//             break;
//     }
// }



//! 18- Write a program to check whether a number is even or odd .
// var num = +window.prompt('Enter a number')

// switch (num % 2 === 0) {
//     case true:
//         console.log('Even');
//         break;
//     default:
//         console.log('Odd');
//         break;
// }


//! 19- Write a program to check whether a number is positive or negative or zero .

// var num = +window.prompt('Enter a number')

// switch (num > 0) {
//     case true:
//         console.log('Positive');
//         break;
//     case false:
//         switch (num < 0) {
//             case true:
//                 console.log('Negative');
//                 break;

//             default:
//                 console.log('Zero');
//                 break;
//         }
// }


//! 20- Write a program to create Simple Calculator .

// var num1 = +window.prompt('Enter the 1st number');
// var operator = window.prompt('Enter the operator u want to use')
// var num2 = +window.prompt('Enter the 2nd number')

// var result

// switch (operator) {
//     case '+':
//         result = num1 + num2
//         break;
//     case '-':
//         result = num1 - num2
//         break;
//     case '*':
//         result = num1 * num2
//         break;
//     case '/':
//         switch (num1) {
//             case num1 = 0:
//                 result = 'Error'
//                 break;

//             default:
//                 result = num1 / num2
//                 break;
//         }
// }
// console.log(result);

