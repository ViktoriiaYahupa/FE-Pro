'use strict';

const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';

function generateKey(length, characters) {
    // empty string to accumulate randomly selected characters
    let result = '';

    for (let i = 0; i < length; i++) {
        // generate some random index in range of characters set length
        let someKeyElementIndex = Math.floor(Math.random() * characters.length);

        // get some character from the string using its index
        let keyElement = characters[someKeyElementIndex];
        result = result + keyElement
    }

    return result;
}

const key = generateKey(5, characters);
console.log(`Рядок випадкових символів: --> ${key}`);