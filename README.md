# ДЗ 32. `findValuesByKey`
_Створено: 27.06.2025 20:48_

_Здати до: 1 липня 01:00_
***
**Напишіть функцію `findValuesByKey(obj, targetKey)`, яка:**

1. Приймає довільний вкладений об'єкт `obj`.
2. Повертає масив усіх значень, що відповідають ключу `targetKey` (ключ може з’являтися на будь-якому рівні вкладеності, й кілька разів).
***
Приклад:
```` javascript 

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

findValuesByKey(data, "id");
// ➜ [1, 2, 3, 4, 5]
