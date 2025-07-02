'use strict';

const arrNums = [16, -37, 54, -4, 72, -56, 47, 4, -16, 25, -37, 46, 4, -51, 27, -63, 4, -54, 76, -4, 12, -35, 4, 47];
console.log('початковий масив: ', arrNums);

console.log('******************   1   ******************')

const positiveNumbers = arrNums.filter(num => num > 0);
console.log('додатні числа з масиву: ', positiveNumbers)

const positiveNumbersSum = positiveNumbers.reduce((summ, number) => summ + number, 0);
console.log('сума позитивних елементів: ', positiveNumbersSum)

const countPositiveNumbers = positiveNumbers.length;
console.log('кількість позитивних елементів: ', countPositiveNumbers)

console.log('******************   2   ******************')

const minElementValue = Math.min(...arrNums)
console.log('значення мінімального елемента: ', minElementValue)

const minElementIndex = arrNums.indexOf(minElementValue)
console.log('індекс мінімального елемента :', minElementIndex)
console.log('порядковий номер мінімального елемента :', minElementIndex + 1)

console.log('******************   3   ******************')

const maxElementValue = Math.max(...arrNums)
console.log('значення максимального елемента:', maxElementValue)

const maxElementIndex = arrNums.indexOf(maxElementValue)
console.log('індекс максимального елемента :', maxElementIndex)
console.log('порядковий номер максимального елемента :', maxElementIndex + 1)


console.log('******************   4   ******************')

const negativeNumbers = arrNums.filter(num => num < 0);
console.log('від\'ємні числа з масиву: ', negativeNumbers)

const countNegativeNumbers = negativeNumbers.length;
console.log('кількість негативних елементів: ', countNegativeNumbers)

console.log('******************   5   ******************')

const oddPositive = positiveNumbers.filter(num => !(num % 2 === 0));
console.log('непарні додатні числа: ', oddPositive);

const countOddPositive = oddPositive.length;
console.log('кількість непарних додатніх чисел: ', countOddPositive)

console.log('******************   6   ******************')

const evenPositive = positiveNumbers.filter(num => num % 2 === 0);
console.log('парні додатні числа: ', evenPositive);

const countEvenPositive = evenPositive.length;
console.log('кількість парних додатніх чисел: ', countEvenPositive)

console.log('******************   7   ******************')

const evenPositiveSum = evenPositive.reduce((summ, number) => summ + number, 0);
console.log('сума парних позитивних чисел: ', evenPositiveSum);

console.log('******************   8   ******************')

const oddPositiveSum = oddPositive.reduce((summ, number) => summ + number, 0);
console.log('сума непарних позитивних чисел: ', oddPositiveSum);

console.log('******************   9   ******************')

const positiveNumbersProduct = positiveNumbers.reduce((prodAcc, number) => prodAcc * number, 0);
console.log('добуток позитивних чисел: ', positiveNumbersProduct)

console.log('******************   10   ******************')

const maxValue = Math.max(...arrNums)
console.log('найбільший елемент масиву: ',  maxValue)

const newArray = arrNums.map(num => num === maxValue ? maxValue : 0);
console.log('оновлений масив: ', newArray);






