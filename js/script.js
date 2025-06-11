'use strict';

//***********************************************************************************************
// 1. Print the numbers from 10 to 20 on a single line separated by commas.

let str = '';
for (let i = 10; i <= 20; i++){
    str += `${i}, `
}
console.log(`Рядок чисел від 10 до 20: ${str}`);

//************************************************************************************************
// 2. Output squares of numbers from 10 to 20.

let sqr = '';
for (let a = 10; a <= 20; a++){
    sqr = a **2
    console.log(`квадрат числа ${a}: ${a} * ${a} = ${sqr}`)
}

//************************************************************************************************
// 3. Output the multiplication table of 7

const num = 7;
let mult = '';
for (let b = 1; b <= 10; b++){
    mult = num * b;
    console.log(`${num} * ${b} = ${mult}`);
}

//*************************************************************************************************
// 4. The sum of all integers from 1 and 15

let sum = 0;
for (let c = 1; c <= 15; c++){
    sum = sum + c;
}
console.log(`Сума цілих чисел від 1 до 15: ${sum}`)

//************************************************************************************************
// 5. The product of all integers from 15 to 35

//          *******------- number --------*******

let productOfInt = 1;
for (let d = 15; d <= 35; d++){
    productOfInt = productOfInt * d;
}
console.log(`Добуток цілих чисел від 15 до 35: ${productOfInt}`)

//          *******------- BigInt --------*******

let productOfBigN = 1n;
for (let dn = 15n; dn <= 35n; dn++){
    productOfBigN = productOfBigN * dn;
}
console.log(`Добуток цілих чисел від 15 до 35 у форматі BigInt: ${productOfBigN}`)

//************************************************************************************************
// 6. Arithmetic mean of all integers from 1 to 500

const minNumb = 1;
const maxNumb = 500;

let average = 0;
let sum1 = 0;

for (let e = minNumb; e <= maxNumb; e++){
    sum1 = sum1 + e;
    average = sum1 / maxNumb;
}
console.log(`Середнє арифметичне всіх чисел від ${minNumb} до ${maxNumb} складає: ${average}`)

//************************************************************************************************
// 7. Output the sum of only even numbers in the range from 30 to 80

let sumEven = 0;
for (let f = 30; f <= 80; f++){
    if (f % 2 !== 0){
        continue;
    }
    else {
        sumEven = sumEven + f
    }
}
console.log(`Сума цілих парних чисел від 30 до 80: ${sumEven}`)

//************************************************************************************************
// 8. All numbers in the range from 100 to 200 are multiples of 3

let arrMultiples3 = [];
for (let g = 100; g <= 200; g++){
    if (g % 3 === 0){
        arrMultiples3.push(g)
    }
}
console.log(`Масив чисел кратних 3 в діапазоні від 100 до 200: ${arrMultiples3}`);

for (let h = 0; h < arrMultiples3.length; h++){
    console.log(`${h + 1}-e число кратне 3 в діапазоні від 100 до 200: ${arrMultiples3[h]}`)
}

//************************************************************************************************
// 9. Given a natural number. Find and output all its divisors.

/* (From Wikipedia, the free encyclopedia)

 In mathematics, the natural numbers are the numbers 0, 1, 2, 3, and so on, possibly excluding 0.
 Natural numbers can be used for counting.
 The natural numbers form a set, commonly symbolized as a bold N.*/

let numberN = 10;

// natural numbers must be positive
if (numberN > 0)  {
    console.log(`Дільники числа ${numberN}:`)
}

//          *******------- дільники без остачі --------*******

let arrDivisors = [];

for (let j = 1; j <= numberN; j++){
    if (numberN % j === 0) {
        console.log(`ділиться без остачі на: ${j}`);
        arrDivisors.push(j)
    }
}

//*************************************************************************************************
// 10. Find the number of even divisors of a natural number

//          *******------- дільники без остачі --------*******

let arrEvenDivisors = [];
for (let k = 0; k < arrDivisors.length; k++){
    if (arrDivisors[k] % 2 === 0){
        arrEvenDivisors.push(arrDivisors[k]);
    } else {
        continue;
    }
}
if (arrEvenDivisors.length === 0){
    console.log(`число ${numberN} не має парних дільників, що діляться без остачі`)
} else {
    console.log(`Кількість парних дільників (діляться без остачі) числа ${numberN}: ${arrEvenDivisors.length}`)
}

//*************************************************************************************************
// 11. Find the sum of even divisors of a natural number

//          *******------- дільники без остачі --------*******

let sumDevisors = 0;

for (let s = 0; s < arrEvenDivisors.length; s++){
    sumDevisors += arrEvenDivisors[s];
}
console.log(`Сума парних дільників (які діляться без остачі) числа ${numberN}: ${sumDevisors}`);

//*************************************************************************************************

// 12. Multiplication table

for (let m = 1; m <= 10; m++){
    for (let u = 1; u <= 10; u++)
    console.log(`${m} * ${u} = ${m * u}`);
}