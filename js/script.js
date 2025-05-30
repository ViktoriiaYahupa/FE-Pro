'use strict';

const userName = prompt("Назвіть Ваше ім'я");
const userAge = +prompt("Вкажість свій вік");

const userConsent = confirm("Ви згодні прийняти участь?");

let userStatus = null;
let userId = null;
let bonusCode = null;
let secondName = undefined;

if (userConsent) {
    userStatus = 'участь підтверджено';
    userId = 787897897878978787897879n;
    bonusCode = null;
    secondName = undefined;
} else {
    userStatus = 'відмовився від участі'
};

alert(`Привіт ${userName}!\nТвій вік: ${userAge}.\nТвій статус: ${userStatus}.`)

console.log("Ім'я:", userName, typeof userName);
console.log("Вік:", userAge, typeof userAge);
console.log("Згода на участь:", userConsent, typeof userConsent);
console.log("Статус користувача:", userStatus, typeof userStatus);
console.log("Ідентифікатор користувача:", userId, typeof userId);
console.log("Бонус-код:", bonusCode, typeof bonusCode);
console.log("Альтернативне ім'я:", secondName, typeof secondName);
