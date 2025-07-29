import Student from './Student.js';

const studentInstance1 = new Student('Taras', 'Shevchenko', 1980);
//урок 1
studentInstance1.present();
studentInstance1.setMark(100);
//урок 2
studentInstance1.present();
studentInstance1.setMark(100);
//урок 3
studentInstance1.present();
studentInstance1.setMark(100);
//урок 4
studentInstance1.present();
studentInstance1.setMark(100);
//урок 5
studentInstance1.present();
studentInstance1.setMark(100);
//урок 6
studentInstance1.present();
studentInstance1.setMark(100);
//урок 7
studentInstance1.present();
studentInstance1.setMark(100);
//урок 8
studentInstance1.present();
studentInstance1.setMark(100);
//урок 9
studentInstance1.present();
studentInstance1.setMark(100);
//урок 10
studentInstance1.present();
studentInstance1.setMark(100);
//урок 11
studentInstance1.present();
studentInstance1.setMark(100);
//урок 12
studentInstance1.present();
studentInstance1.setMark(100);
//урок 13
studentInstance1.present();
studentInstance1.setMark(100);
//урок 14
studentInstance1.present();
studentInstance1.setMark(100);
//урок 15
studentInstance1.present();
studentInstance1.setMark(100);
//урок 16
studentInstance1.present();
studentInstance1.setMark(100);
//урок 17
studentInstance1.present();
studentInstance1.setMark(100);
//урок 18
studentInstance1.present();
studentInstance1.setMark(100);
//урок 19
studentInstance1.present();
studentInstance1.setMark(100);
//урок 20
studentInstance1.present();
studentInstance1.setMark(100);
//урок 21
studentInstance1.present();
studentInstance1.setMark(100);
//урок 22
studentInstance1.present();
studentInstance1.setMark(100);
//урок 23
studentInstance1.present();
studentInstance1.setMark(100);
//урок 24
studentInstance1.present();
studentInstance1.setMark(100);
//урок 25
studentInstance1.present();
studentInstance1.setMark(100);

const result1 = `
Ім'я: ${studentInstance1.name} ${studentInstance1.lastName}
Вік: ${studentInstance1.getAge()}
Середній бал: ${studentInstance1.averageMark()}
Відвідуваність: ${studentInstance1.averageAttendance()}
Підсумок: ${studentInstance1.summary()}`;

console.log(result1);

console.log(studentInstance1);

//*******************************************************************

const studentInstance2 = new Student('Lesia', 'Ukrainka', 1990);

//урок 1
studentInstance2.present();
studentInstance2.setMark(95);

//урок 2
studentInstance2.present();
studentInstance2.setMark(70);

//урок 3
studentInstance2.present();
studentInstance2.setMark(44);

//урок 4
studentInstance2.present();
studentInstance2.setMark(90);

//урок 5
studentInstance2.absent();
studentInstance2.setMark();

//урок 6
studentInstance2.absent();

//урок 7
studentInstance2.present();
studentInstance2.setMark(100);

//урок 8
studentInstance2.present();
studentInstance2.setMark(50);

//урок 9
studentInstance2.present();
studentInstance2.setMark(33);

//урок 10
studentInstance2.present();
studentInstance2.setMark(100);

//урок 11
studentInstance2.present();
studentInstance2.setMark(100);

//урок 12
studentInstance2.present();
studentInstance2.setMark(10);

//урок 13
studentInstance2.present();
studentInstance2.setMark(100);

//урок 14
studentInstance2.present();
studentInstance2.setMark(100);

//урок 14
studentInstance2.absent();
studentInstance2.setMark();

//урок 16
studentInstance2.present();
studentInstance2.setMark(100);

//урок 17
studentInstance2.present();
studentInstance2.setMark();

//урок 18
studentInstance2.present();
studentInstance2.setMark(100);

//урок 19
studentInstance2.present();
studentInstance2.setMark();

//урок 20
studentInstance2.present();
studentInstance2.setMark(100);

//урок 21
studentInstance2.present();
studentInstance2.setMark(100);

//урок 22
studentInstance2.present();
studentInstance2.setMark();

//урок 23
studentInstance2.present();
studentInstance2.setMark(62);

//урок 24
studentInstance2.present();
studentInstance2.setMark(100);

//урок 25
studentInstance2.present();
studentInstance2.setMark(88);



const result2 = `
Ім'я: ${studentInstance2.name} ${studentInstance2.lastName}
Вік: ${studentInstance2.getAge()}
Середній бал: ${studentInstance2.averageMark()}
Відвідуваність: ${studentInstance2.averageAttendance()}
Підсумок: ${studentInstance2.summary()}`;

console.log(result2);


console.log(studentInstance2);

