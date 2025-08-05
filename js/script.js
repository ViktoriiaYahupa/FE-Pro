'use strict';

console.log('***********   Task 1. Map   ***********')

function groupByCategory(items) {
    const categoryMap = new Map();
    for (const item of items) {
        const category = item.category;
        if(categoryMap.has(category)) {
            categoryMap.get(category).push(item);
        } else {
            categoryMap.set(category, [item]);
        }

    }
    return categoryMap;
}

const electronics = {name: 'Electronics'};
const books = { name: 'Books' };

const items = [
    {name: 'Book C', category: books},
    {name: 'Laptop', category: electronics},
    {name: 'Phone', category: electronics},
    {name: 'Book A', category: books},
    {name: 'Book B', category: books}
];

const result = groupByCategory(items);
console.log(result);

console.log('товари з категорії "електроніка"', result.get(electronics));
console.log('товари з категорії "книжки"', result.get(books));


console.log('***********   Task 2. Set   ***********')

function filterUniqueByReference(arr){
    return Array.from(new Set(arr))
}

const obj1 = { name: "a" };
const obj2 = { name: "a" };

const input = [obj1, obj1, obj2, obj2, obj1];

const result2 = filterUniqueByReference(input);
console.log('масив унікальних об\'єктів: ', result2);


console.log('***********   Task 3. WeakMap   ***********')

function createMetadataStorage(){
    const weakMetadata = new WeakMap();
    return{
        // set metadata for the object
        setMetadata(obj, metadata){
            weakMetadata.set(obj, metadata);
        },

        // get metadata associated with the object
        getMetadata(obj){
            return weakMetadata.get(obj)
        },

        // check if the object has associated metadata
        hasMetadata(obj){
            return weakMetadata.has(obj)
        }
    }
}
const storage = createMetadataStorage();

const user1 = {name: "Анна"};
const user2 = {name: "Олег"};

storage.setMetadata(user1, {role: "admin"});
storage.setMetadata(user2, {role: "user"});

console.log(`${user1.name}: metadata`, storage.getMetadata(user1));
console.log(`${user2.name}: metadata`, storage.getMetadata(user2));
console.log(`Чи є metadata у ${user2.name}:`, storage.hasMetadata(user2));

console.log('***********   Task 4. WeakSet   ***********')

class ObjectTracker {
    constructor() {
        this.processedObjects = new WeakSet();
    };

    mark(obj) {
        this.processedObjects.add(obj);
    };

    wasProcessed(obj) {
        return this.processedObjects.has(obj);
    }
}

const tracker = new ObjectTracker();

const obj = { name: "A" };

console.log('перевірка об"єкта:')
console.log(`об'єкт ${obj.name} вже оброблений? - `, tracker.wasProcessed(obj));
tracker.mark(obj);
console.log(`об'єкт ${obj.name} позначено як "оброблений" методом mark(obj)`);
console.log(`об'єкт ${obj.name} оброблений після mark(obj)? - `, tracker.wasProcessed(obj));