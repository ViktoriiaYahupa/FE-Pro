'use strict';

//**********************************************************************************************
// #1. Given an array with elements of different types.
// Create a function that calculates the arithmetic mean of only the numeric elements of this array.
//**********************************************************************************************

const arr = [-1, 22, 'element', 33.3, -4, 5, 'number', true, 847, null];
//const arr = ['element', '33.3', '-4', 5n, 'number', true, null, undefined, NaN];

const numArray = [];
for (let i = 0; i < arr.length; i += 1) {
    let currentElement = arr[i];
    if(typeof currentElement === 'number' && !Number.isNaN(currentElement)) {
        numArray.push(currentElement);
        //console.log(currentElement);
    }
}
console.log('масив чисел: ', numArray); // array of only the numeric elements

const arithmeticMean = (numArray) => {
    if (numArray.length === 0) {
        console.error(`недостатньо даних для розрахунку`);
        return null;
    }

    let result;
    const elementSum = numArray.reduce((accum, element) => accum + element, 0);
    result = elementSum / numArray.length;
    return result;
}
console.log('середнє арифметичне: ', arithmeticMean(numArray));



//**************************************************************************************************
// #2. Write a function doMath(x, znak, y), which receives 3 arguments: numbers x and y, string znak.
// The variable znak can contain: +, -, *, /, %, ^ (degree).
// Output the result of the mathematical operation specified in the variable znak.
// Both numbers and sign come from the user.
//**************************************************************************************************

const doMath = (x, znak, y) => {

    const arrOperations = [
        {znakOper: '+', funcToDo: (num1, num2) => num1 + num2},
        {znakOper: '-', funcToDo: (num1, num2) => num1 - num2},
        {znakOper: '*', funcToDo: (num1, num2) => num1 * num2},
        {znakOper: '/', funcToDo: (num1, num2) => num1 / num2},
        {znakOper: '%', funcToDo: (num1, num2) => num1 % num2},
        {znakOper: '^', funcToDo: (num1, num2) => num1 ** num2}
    ];

    const mathOperation = arrOperations.find(operObject => operObject.znakOper === znak);
if (!mathOperation) {
    console.error(`введено не вірний знак`);
    return null;
}
const result = mathOperation.funcToDo(x, y);
console.log(`результат: ${x} ${znak} ${y} = ${result}`);
}

const x = +prompt(`введіть перше число`);
const y = +prompt(`введіть друге число`);
const znak = prompt(`введіть знак математичної дії`);
if (Number.isNaN(x) || Number.isNaN(y)) {
    console.error(`значення х та у мають бути числами`);
} else {
    doMath(x, znak, y);
}



// ***************************************************************************************************
// #3. Write a function to fill a two-dimensional array with user data.
// The length of the main array and the internal arrays is specified by the user.
// The values of all elements of all arrays are specified by the user.
//***************************************************************************************************

const multiArray = () => {

    const arrayRows = +prompt(`задайте кількість рядів в масиві`);
    if(Number.isNaN(arrayRows) || arrayRows <= 0) {
        console.error(`Кількість рядів має бути додатним числом`);
        return null;
    }

    const result = [];
    for (let i = 0; i < arrayRows; i += 1) {
        const elementsInput = prompt(`введіть елементи масиву ${i+1}, розділяючи їх пробілами або комами`);
        const elemOfArray = elementsInput.split(/[\s,]+/);
        result.push(elemOfArray);
    }
    console.log(result);
    console.table(result);
    return result;
}
multiArray();



// **************************************************************************************************
//#4. Create a function that removes all the characters from a string that we passed in as the second argument.
// 'func("hello world", ['l', 'd'])' will return "heo wor".
// The output string and the characters to remove are specified by the user.
//**************************************************************************************************

const cleaningFunc = (str, charsArray) => {
    let result = '';

    const foundAtLeastOne = charsArray.some(char => str.includes(char));
    if (!foundAtLeastOne) {
        console.error('жоден із вказаних символів не знайдений в рядку')
        return str;
    }

    for(let i = 0; i < str.length; i += 1) {
        const currentChar = str[i];
        if(!charsArray.includes(currentChar)) {
            result += currentChar;
        }
    }

    return result;
}

const str = prompt(`введіть рядок для очищення`);
console.log('початковий рядок: ', str);

const charsToDelete = prompt(`введіть символи для видалення`);
const charsArray = charsToDelete.split('');
console.log('масив елементів для видалення: ', charsArray);

const cleanedString = cleaningFunc(str, charsArray);
console.log('очищений рядок: ', cleanedString);
