'use strict';

const hours = +prompt('Назвіть число годин');
if (isNaN(hours) || hours <= 0) {
    alert(`Вкажіть дані в правильному форматі`)
} else {
    const seconds = hours * 3600;
    alert(`В ${hours} годин ${seconds} секунд`)
};