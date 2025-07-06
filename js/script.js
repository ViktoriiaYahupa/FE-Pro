'use strict';

const arr = ['apple', 'pear', 'plum', 'melon', 'pineapple'];
const arr2 = [1, 2, 3, 4, 5];

const variablesDifference = () => {
    for (let i = 0; i < arr.length; i++) {

        console.log('*********** в циклі до оголошення ************');

        console.log('var fruit --> ',variable1); // undefined
        //console.log('let fruit -->', variable2); // Uncaught ReferenceError: Cannot access 'variable2' before initialization at variablesDifference
        //console.log('const fruit -->', variable3); // Uncaught ReferenceError: Cannot access 'variable3' before initialization at variablesDifference
        console.log('var2 fruit --> ', variable4);

        var variable1 = arr[i];
        let variable2 = arr[i];
        const variable3 = arr[i];
        var variable4 = arr[i];

        /*console.log('*********** в циклі після оголошення ************');
        console.log(variable1);
        console.log(variable2);
        console.log(variable3);*/
    }

    for (let j = 0; j < arr2.length; j++) {

        var variable11 = arr2[j];
        let variable21 = arr2[j];
        const variable31 = arr2[j];
        var variable41 = arr2[j];

        console.log('*********** в циклі після оголошення ************');
        console.log('var number--> ', variable11);
        console.log('let number--> ', variable21);
        console.log('const number--> ', variable31);
        console.log('var2 number--> ', variable41);
    }

    console.log('*********** за межами циклу ************');
    console.log('var fruit--> ', variable1); // можна вивести

    //console.log(variable2); // Uncaught ReferenceError: variable2 is not defined at variablesDifference

    //console.log(variable3); // Uncaught ReferenceError: variable3 is not defined at variablesDifference

    console.log('var2 fruit--> ', variable4)
    console.log('var number--> ', variable11);
    console.log('var2 number--> ', variable41);
}
variablesDifference();

/* Змінна оголошена через var має функціональну область видимості (functional scope). Вона буде доступна всюди в межах функції
   всередині якої вона була оголошена, не залежно від того де саме у функції це оголошення знаходиться.
   Змінна оголошена через var піддається хоістингу, тобто оголошення змінної підіймається на початок її області видимості (підіймається лише
   оголошення, а не ініціалізація змінної, тому коли виводимо var в консоль до моменту оголошення змінної отримуємо undefined).
*/

/* Змінні оголошені через let / const мають блочну область видимості (block scope). Вони будуть видимі лише в межах певного блоку, де
   вони були оголошені (тобто в межах фігурних дужок {} в середині тіла циклу).
   let і const також піддаються хоістингу і реєструються на початку своєї блочної області видимості.
   Але на відміну від змінної var, до моменту виконання рядка коду де вони оголошуються, let і const не ініціалізуються навіть як undefined.
   Це пов'язано з тим, що let і const потрапляють до Temporal Dead Zone. TDZ знаходиться між початком області видимості змінної
   (оголошеної через let або const) і аж до моменту коли ця зміна фактично ініціалізується.
   Спроба отримати доступ до змінної в цей час / в цьому проміжку викличе помилку ReferenceError: Cannot access variable before initialization.
   Спроба отримати доступ до let або const за межами циклу викличе помилку ReferenceError: variable is not defined,
   тому що їх область видимості лише в тілі циклу де вони оголошені
*/
