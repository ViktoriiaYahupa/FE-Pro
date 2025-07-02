'use strict';

console.log('***************************** indexOf *****************************');

const indexOfFoo = (array, searchElement) => {
    for(let i = 0; i < array.length; i++) {

        if(array[i] === searchElement) {
            return i;
        }
    }
    return -1;
}

const array = [11, 12, 13, 14, 15, 14];
let searchElement = 14;

console.log('array: ', array);
console.log('searched element: ', searchElement);
console.log('index of searched element: ', indexOfFoo(array, searchElement));

let searchElement11 = 1444;

console.log('searched element: ', searchElement11);
console.log('index of searched element: ', indexOfFoo(array, searchElement11));

//***********************************************************************************************************
console.log('***************************** lastIndexOf *****************************');

const lastIndexOfFoo = (array2, searchElement2) => {
    for(let j = array2.length - 1; j >= 0; j -= 1) {
        if(array2[j] === searchElement2) {
            return j;
        }
    }
    return -1;
}

const array2 = [111, 155, 122, 133, 144, 155];
let searchElement2 = 155;

console.log('array: ', array2);
console.log('searched element: ', searchElement2);
console.log('index of searched element: ', lastIndexOfFoo(array2, searchElement2));

let searchElement22 = 1;

console.log('searched element: ', searchElement22);
console.log('index of searched element: ', lastIndexOfFoo(array2, searchElement22));


console.log('***************************** find *****************************');

const findFoo = (array3, callback3) => {
    for (let index3 = 0; index3 < array3.length; index3 ++) {
        let currentElement3 = array3[index3];

        if(callback3(currentElement3, index3, array3)) {
            return currentElement3;
        }
    }
    return undefined;
}

const array3 = [47, 18, 36, 303, 9999, 1, 14];
const found = findFoo(array3, (currentElement3) => currentElement3 % 3 === 0);

console.log('array: ', array3);
console.log('перший знайдений елемент кратний 3: ', found);

const found1 = findFoo(array3, (currentElement3) => currentElement3 % 5 === 0);

console.log('перший знайдений елемент кратний 5: ', found1);

//***********************************************************************************************************
console.log('***************************** findIndex *****************************');

const findIndexFoo = (array4, callback4) => {
    for (let index4 = 0; index4 < array4.length; index4 ++) {
        let currentElement4 = array4[index4];
        if(callback4(currentElement4, index4, array4)) {
            return index4;
        }
    }
    return -1;
}

const arrNumbers = [1, 15, 27, 98, 135];
console.log('array: ', arrNumbers);

const index4 = findIndexFoo(arrNumbers, (number4) => number4 > 20);
console.log('індекс першого знайденого числа більше 20: ', index4);

const index44 = findIndexFoo(arrNumbers, (number4) => number4 > 2025);
console.log('індекс першого знайденого числа більше 2025: ', index44);


//*********************************************************************************************************
console.log('***************************** includes *****************************');

const includesFoo = (array5, searchedElement5) => {

    for(let index5 = 0; index5 < array5.length; index5 ++) {
        let currentElement5 = array5[index5];
        if(currentElement5 === searchedElement5) {
            return true;
        }
    }
    return false;
}
const array5 = ['apple', 'banana', 'orange', 'grape'];
console.log('array: ', array5);

const searchedElement5 = 'orange';
console.log('searchedElement: ', searchedElement5);

const result = includesFoo(array5, searchedElement5);
console.log(`includes ${searchedElement5}: ${result}`)


const searchedElement55 = 'tomato';
console.log('searchedElement: ', searchedElement55);

const result55 = includesFoo(array5, searchedElement55);
console.log(`includes ${searchedElement55}: ${result55}`)


//********************************************************************************************************
console.log('***************************** every *****************************')

const everyFoo = (array6, callback6) => {

    for (let index6 = 0; index6 < array6.length; index6++) {
        let currentElement6 = array6[index6];
        if(!callback6(currentElement6, index6, array6)){
            return false;
        }
    }
    return true;
}

const array6 = [12, 70, 421, 1110, 298];
console.log('array: ', array6)

const result6 = everyFoo(array6, (currentElement) => currentElement % 2 === 0);
console.log('every number in array is even: ', result6)

const array61 = [12, 70, 424, 1110, 298];
console.log('array: ', array61)

const result61 = everyFoo(array61, (currentElement) => currentElement % 2 === 0);
console.log('every number in array is even: ', result61);


//********************************************************************************************************
console.log('***************************** some *****************************')

const likeSomeFoo = (array7, callback7) => {

    for (let index7 = 0; index7 < array7.length; index7 += 1) {
        let currentElement7 = array7[index7];
        if(callback7(currentElement7, index7, array7)){
            return true;
        }
    }
    return false;
}

const array7 = [17, 77, 427, 1111, 298];
console.log('array: ', array7)

const result7 = likeSomeFoo(array7, (currentElement) => currentElement % 2 === 0);
console.log('some numbers in array are even: ', result7)

const array71 = [17, 77, 427, 1111, 299];
console.log('array: ', array71)

const result71 = likeSomeFoo(array71, (currentElement) => currentElement % 2 === 0);
console.log('some numbers in array are even: ', result71)