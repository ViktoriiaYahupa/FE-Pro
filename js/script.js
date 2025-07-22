'use strict';

const findValuesByKey = (obj, targetKey) => {
    const result = [];

    const search = (value) => {
        if(Array.isArray(value)){
            for( let i = 0 ; i < value.length ; i++){
                search(value[i]);
            }
        } else if(typeof value === 'object' && value !== null){
            for (const key in value){
                if(key === targetKey){
                    result.push(value[key]);
                }
                search(value[key]);
            }
        }
    }
    search(obj);
    return result;
}

const data = {
    id: 1,
    name: "root",
    meta: {
        id: 2,
        parent: {
            id: 3,
            name: "leaf",
        },
    },
    array: [
        { id: 4 },
        { name: "node", children: [{ id: 5 }] },
    ],
};
const targetKey = 'id';
const result = findValuesByKey(data, "id");
console.log('масив значень з ключем ', targetKey, ': ', result);