'use strict';

// Ask user his/her mane
const userName = prompt('What is your name?');

// Ask user about greeting
const userDecision = confirm(userName + ', do you want to see greeting?');

// If user's answer is positive (=true), show greeting message
if (userDecision) {
    alert('Hello,' + userName + '! Have a nice day!')
};
