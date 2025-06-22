'use strict';

const verificationData = (arr) => {
    if(!Array.isArray(arr)){
        console.error(`як вхідні дані очікується масив`);
        return false;
    } else if(arr.length === 0) {
        console.error(`вхідний масив порожній`);
        return false;
    }

    const allElements = arr.every(element => typeof element === 'number' && !isNaN(element));
    if(!allElements){
        console.error(`всі елементи масиву мають бути числами`);
        return false;
    }

    return true;
}

const positiveNum = (arr) => {
    let result = [];
    if(verificationData(arr)){
        for (let i = 0; i < arr.length; i += 1 ) {
            if(arr[i] > 0){
                result.push(arr[i]);
            }
        }

        console.log(result);

        if(result.length > 0) {
            return result;
        } else {
            return null;
        }
    }
}

const arr = [1, 2, 3, -1, -2, -3];
positiveNum(arr);



//*********************************************************************************************
/*
//function positiveNum(arr){
const positiveNum = (arr) => {
    let result = [];

    if(!Array.isArray(arr)){
        console.error(`як вхідні дані очікується масив`);
        return null;
    } else if(arr.length === 0) {
        console.error(`вхідний масив порожній`);
        return null;
    }

    const allElements = arr.every(element => typeof element === 'number' && !isNaN(element));
    if(!allElements){
        console.error(`всі елементи масиву мають бути числами`);
        return null
    }

    for (let i = 0; i < arr.length; i += 1 ) {
        if(arr[i] > 0){
            result.push(arr[i]);
        }
    }

    console.log(result);

    if(result.length > 0) {
        return result;
    } else {
        return null;
    }

}
const arr = [1, 2, 3, -1, -2, -3];
positiveNum(arr);*/



