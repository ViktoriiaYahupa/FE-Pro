'use strict';

function greetUser (userName){
    if(userName){
        alert(`Привіт, ${userName}!`)
    } else if(userName === ''){
        alert(`Ви натиснули "ОК", але залишили поле для вводу порожнім`)
    } else if(userName === null){
        alert(`Ви не ввели своє ім\'я та натиснули "Скасувати"`)
    }
};

const userName = prompt(`Вкажіть ім\'я`);
greetUser(userName);