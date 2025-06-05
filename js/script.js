'use strict';

const numb1 = +prompt(`Вкажіть перше число`);
const numb2 = +prompt(`Вкажіть друге число`);
const numb3 = +prompt(`Вкажіть третє число`);

if ((isNaN(numb1) || isNaN(numb2) || isNaN(numb3))
    || (numb1 === null || numb2 === null || numb3 === null)
    || (numb1 === '' || numb2 === '' || numb3 === '')) {
    alert(`Вкажіть дані у правильному форматі`)
} else {
    const averageNum = (numb1 + numb2 + numb3) / 3;
    alert(`Середнє арифметичне чисел ${numb1}, ${numb2}, ${numb3} складає ${averageNum}`)
};