'use strict';

const removeElement = (array, item) => {

    if(!array.includes(item)){
        console.error(`в масиві не знайдено елемент ${item}`);
        return array;
    }

    return array.filter(element => element !== item);
   }

const array = [1, 2, 3, 4, 5, 6, 7];
console.log(`початковий масив: ${array}`);
const newArray = removeElement (array, 5);
console.log(`новий масив: ${newArray}`);
