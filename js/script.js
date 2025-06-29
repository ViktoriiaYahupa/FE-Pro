'use strict';

const likeShiftFoo = (exampleArr) => {
    let deletedElement;
    let cleanedArr = [];
    //cleanedArr.length = exampleArr.length - 1;

    if (exampleArr.length > 0) {
        deletedElement = exampleArr[0];
        console.log('deleted element: ', deletedElement);
    }

    for (let i = 1; i <= exampleArr.length - 1; i += 1) {
        cleanedArr[i - 1] = exampleArr[i];
        //console.log(cleanedArr);
    }
    console.log(cleanedArr);

    return deletedElement;
}

const exampleArr = ['1st element', '2nd element', '3rd element', '4th element', '5th element', '6th element', '7th element'];
likeShiftFoo(exampleArr);


//****************************************************************************************************************************
console.log('*************************************************************************')

const likeReversedFoo = (exampleArr2) => {
    if(exampleArr2.length > 0) {
        let arrReversed = [];

        for (let j = exampleArr2.length - 1; j >= 0; j -= 1) {
            console.log(exampleArr2[j]);
            arrReversed[arrReversed.length] = exampleArr2[j];
        }

        for (let j = 0; j < exampleArr2.length; j += 1) {
            exampleArr2[j] = arrReversed[j];
        }
        console.log('exampleArr2 після: ', exampleArr2);
    }

    return exampleArr2;
}

let exampleArr2 = [1, 2, 3, 4, 5];
console.log('exampleArr2 до: ', exampleArr2);
likeReversedFoo(exampleArr2);

