'use strict';

//***************************** age *****************************

const yearInput = prompt(`Вкажи свій рік народження`);
if (yearInput === null || yearInput === '') {
    alert('Шкода, що Ви не захотіли ввести свій рік народження')
}

let userAge;
if (yearInput !== null && yearInput !== '') {
    const year = +yearInput;

    // To determine the user's age, we subtract the year entered by the user
    // from the current year. The current year, in turn, is extracted from the
    // current date using getFullYear()

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    userAge = currentYear - year;
} else {
    userAge = 'невідомий. Ти не вказав дані.';
}

//***************************** city *****************************

const city = prompt(`В якому місті ти проживаєш?`);

if (city === null || city === '') {
    alert('Шкода, що Ви не захотіли ввести назву свого міста')
}

let cityAlert;
switch (city) {
    case 'Київ':
        cityAlert = `Ти живеш у столиці України.`
        break;
    case 'Вашингтон':
        cityAlert = `Ти живеш у столиці США.`
        break;
    case 'Лондон':
        cityAlert = `Ти живеш у столиці Великої Британії.`
        break;
    case '':
        cityAlert = ''
        break;
    default:
        cityAlert = `Ти живеш у місті ${city}`
        break;
}

//***************************** sport *****************************

const favoriteSport = prompt(`Який ваш улюблений вид спорту?`);
if (favoriteSport === null || favoriteSport === '') {
    alert('Шкода, що Ви не захотіли ввести назву свого улюбленого виду спорту')
}

let sportAlert;
switch (favoriteSport) {
    case 'бокс':
        sportAlert = (`Круто! Хочеш стати як Олександр Усик?`)
        break;
    case 'футбол':
        sportAlert = (`Круто! Хочеш стати як Андрій Шевченко?`)
        break;
    case 'теніс':
        sportAlert = (`Круто! Хочеш стати як Еліна Світоліна?`)
        break;
    case '':
        sportAlert = '';
        break;
    default:
        sportAlert = (`Ти полюбляєш ${favoriteSport}`)
}

alert(`Твій вік ${userAge} \n${cityAlert} \n${sportAlert}`)
