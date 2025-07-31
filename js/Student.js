'use strict';

class Student {
    constructor(name, lastName, birthYear) {
        this.name = name;
        this.lastName = lastName;
        this.birthYear = birthYear;

        this.marks = new Array(25).fill(null);
        this.attendance = new Array(25).fill(null);

        this.currentLesson = 0;
    }

    getAge() {
        return new Date().getFullYear() - this.birthYear;
    };

    present() {
        if (this.currentLesson >= 25) {
            return console.warn('Уже пройдено всі заняття');
        }

        this.attendance[this.currentLesson] = true;
        this.currentLesson++;
    };

    absent() {
        if (this.currentLesson >= 25) {
            return console.warn('Уже пройдено всі заняття');
        }

        this.attendance[this.currentLesson] = false;
        this.currentLesson++;
    };

    setMark(mark) {
        const index = this.currentLesson - 1;

        if (index < 0) {
            return console.warn(`[${this.name} ${this.lastName}] Не було ще жодного уроку. Спочатку заповни відвідуваність`);
        }

        if (index >= 25) {
            return console.warn(`[${this.name} ${this.lastName}] Уже всі 25 уроків пройдено. Більше оцінок ставити не можна`);
        }

        if (this.attendance[index] !== true) {
            return console.warn(`[${this.name} ${this.lastName}] Урок №${index + 1}: Оцінку можна ставити тільки якщо студент був присутній`);
        }

        this.marks[index] = mark;
    };

    averageMark() {
        const validMarks = this.marks.filter(mark => typeof mark === 'number');
        if (!validMarks.length) {
            return 0;
        }

        const sum = validMarks.reduce((acc, mark) => acc + mark, 0);
        return Math.round(sum / validMarks.length);
    };

    averageAttendance() {
        const validPresence = this.attendance.filter(wasPresent => typeof wasPresent === 'boolean');
        if (!validPresence.length) {
            return 0;
        }

        const visited = validPresence.filter(wasPresent => wasPresent === true).length;
        return +((visited / validPresence.length).toFixed(2));
    };

    summary() {
        const averageMark = this.averageMark();
        const averageAttendance = this.averageAttendance();

        if (averageMark > 90 && averageAttendance > 0.9) {
            return 'Молодець!'
        }

        if (averageMark < 90 && averageAttendance < 0.9) {
            return 'Редиска!'
        }

        return 'Добре, але можна краще!'
    };
}

export default Student;