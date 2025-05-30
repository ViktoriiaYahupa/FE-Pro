'use strict';


const userName = 'Ivan'; // User's name
const userAge = 20; // Гser's age
const verification = true; // Is the user verified?
const registrationDate = '2025-05-25'; // User's registration date 
const userCardNumber = 12312312312123123123123123n; // User card number
let promoCode = null; // Promo code
let nickName; // Alternative name
let availableBonus = 5320; // Bonus balance

console.log(`Користувач ${userName}, вік ${userAge} років, має бонусів: ${availableBonus}`);
console.log(`Користувач ${userName}, верифікація: ${verification}, дата реєстрації: ${registrationDate}`);
console.log(`Користувач ${userName}, резервне ім\'я: ${nickName}, номер карти користувача: ${userCardNumber}, має ${availableBonus} бонусів`);

console.log('****************************************');

console.log('userName:', typeof userName);
console.log('userAge:', typeof userAge);
console.log('verification:', typeof verification);
console.log('registrationDate:', typeof registrationDate);
console.log('userCardNumber:', typeof userCardNumber);
console.log('promoCode:', typeof promoCode);
console.log('nickName:', typeof nickName);
console.log('availableBonus:', typeof availableBonus);







