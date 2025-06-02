'use strict';

// creating object user

const user = {
    name: 'Ivan',
    age: 30,
    isOnline: true,
    friends: ['John', 'Mark', 'Alisa'],
    settings: {
        theme: 'light',
        notifications: true
    }
};

// creating variable to get first friend's name
const firstFriendName = (user.friends[0]);

// creating variable to get notifications settings
const notificationsEnabled = (user.settings.notifications);

console.log('Ім\'я:', user.name);
console.log('Кількість друзів:', user.friends.length);
console.log('Ім\'я першого друга:', firstFriendName);
console.log('Колір теми:', user.settings.theme);
console.log('Чи увімкнено совіщення:', notificationsEnabled);





