"use strict";
;
;
;
class Participant {
    constructor(name, surname, nationality, education, languages, interests) {
        this.name = name;
        this.surname = surname;
        this.nationality = nationality;
        this.education = education;
        this.languages = languages;
        this.interests = interests;
    }
    ;
    iscrivitiCorso(corso) {
        corso.aggiungiPartecipante(this);
        console.log(`${this.name} ${this.surname} has signed up for the course ${corso.courseTitle}`);
    }
}
;
class Corso {
    constructor(courseTitle, description, field, duration, student) {
        this.courseTitle = courseTitle;
        this.description = description;
        this.field = field;
        this.duration = duration;
        this.student = student;
    }
    aggiungiPartecipante(students) {
        this.student.push(students);
    }
}
class Azienda {
    constructor(companyName, workField, companyDescription, openPosition) {
        this.companyName = companyName;
        this.workField = workField;
        this.companyDescription = companyDescription;
        this.openPosition = openPosition;
    }
    offriPosizione(participant, position) {
        if (this.openPosition.includes(position)) {
            console.log(`${this.companyName} offers to ${participant.name} ${participant.surname} the position of ${position}.`);
        }
        else {
            console.log(`${this.companyName} does not have the position "${position}" available.`);
        }
    }
}
;
let student1 = new Participant(`James`, `Smith`, `England`, `EQF 4`, [`English`, `Dutch`], [`Taxi driver`, `Mechanic`, `Driver`]);
let student2 = new Participant(`Simone`, `Rossi`, `Italy`, `EQF 6`, [`English`, `Italian`], [`Web developer`]);
let student3 = new Participant(`Jamal`, `Muhammad`, `Moroccan`, `EQF 4`, [`English`, `French`, `Arabic`, `Spanish`], [`Interpreter`]);
let course1 = new Corso(`Automotive mechanic`, `Hands-on skills for a career in automotive mechanics.`, `Automotive repair and maintenance`, `2 months`, []);
let course2 = new Corso(`Interpreter`, `Become a skilled airport language interpreter.`, `Interpreter`, `6 months`, []);
let course3 = new Corso(`Full Stack Development`, `Become a full-stack developer.`, `Web develop`, `1 year`, []);
let azienda1 = new Azienda(`The Car Doctor`, `Automotive repair and maintenance`, `repair and maintain cars efficiently`, [`Mechanic`]);
let azienda2 = new Azienda(`Microsoft`, `Information Technology`, `Microsoft is a global technology company that develops software, hardware, and cloud services, including Windows, Office, and Azure.`, [`Full Stack Developer`, `Back-end developer`]);
let azienda3 = new Azienda(`Schiphol Airport Amsterdam`, `Language Services`, `One of Europe’s busiest airports, providing passenger and cargo services worldwide`, [`Airport Interpreter`, `Customer Service Officer`]);
student1.iscrivitiCorso(course1);
student2.iscrivitiCorso(course3);
student3.iscrivitiCorso(course2);
azienda1.offriPosizione(course1.student[0], `Mechanic`);
azienda2.offriPosizione(course3.student[0], `Full Stack Developer`);
azienda3.offriPosizione(course2.student[0], `Airport Interpreter`);
