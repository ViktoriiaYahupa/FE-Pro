# ДЗ 46. Парсер `URL` через клас
_Створено: 05.08.2025 21:44_ <br>
_Здати до: 8 серпня 01:00_

***
Перед виконанням прочитати - https://www.w3schools.com/js/js_window_location.asp
***
### Мета: глибше зрозуміти властивості `window.location` та розібрати `URL` на частини.
***
**Умови:<br>**

Створіть клас `URLParser` з конструктором, що приймає повний `URL`.<br>
<br>
Додайте геттери:<br>
`protocol` → повертає `http:` або `https:`<br>
`hostname` → повертає домен<br>
`path` → повертає шлях (`/products/item`)<br>
`queryParams` → повертає об’єкт з query-параметрами (`{search: "book", page: "2"}`)<br>
<br>
**!!! ВИКОРИСТАННЯ `window.location` або `location` ЗАБОРОНЕНО !!!**
***
Приклад:
````javascript
const parser = new URLParser("https://example.com/products/item?search=book&page=2");
console.log(parser.queryParams); // { search: "book", page: "2" }
````