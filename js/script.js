'use strict';

const session = {
    userName: prompt('Вкажіть своє ім\'я'),
    userAge: +prompt('Вкажіть ваш вік'),
    userAgreement: confirm('Хочете отримувати сповіщення?'),
    userId: 123121145655898795n,
    lastLogin: null,
    nickname: undefined,
    favoriteTech: ['html', 'css', 'js'],
    settings: {
        theme: 'dark',
        autoLogin: false
    },
};

alert(`Привіт, ${session.userName}! Ваш ID ${session.userId}.`)

console.log('Ім\'я:', session.userName, typeof session.userName);
console.log('Вік:', session.userAge, typeof session.userAge)
console.log('Згода на сповіщення:', session.userAgreement, typeof session.userAgreement)
console.log('ID користувача:', session.userId, typeof session.userId)
console.log('Останній вхід:', session.lastLogin, typeof session.lastLogin)
console.log('Нікнейм:', session.nickname, typeof session.nickname)
console.log('Улюблені технології:', session.favoriteTech, typeof session.favoriteTech)
console.log('Налаштування:', session.settings, typeof session.settings)
console.log('Тема:', session.settings.theme, typeof session.settings.theme)
console.log('Автоматичне логування:', session.settings.autoLogin, typeof session.settings.autoLogin)
console.log('Сесія в браузері:', session, typeof session);

