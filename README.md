IncluDO - Migrant Training Management System

IncluDO is a TypeScript project that models the operational structure of a professional training school for migrants. 
The system demonstrates how technology can facilitate the social and professional integration of migrants and disadvantaged individuals by connecting participants, training courses, and partner companies.



PROJECT OVERVIEW

IncluDO organizes free professional training programs in collaboration with local artisans and companies. Migrants learn practical skills while gaining access to potential job opportunities.

The project focuses on:

Modeling participants, courses, and partner companies using TypeScript interfaces and classes.

Simulating course enrollment and job offers for participants.

Demonstrating how technology can support workforce integration and skill development.



TECHNOLOGIES USED

TypeScript for type-safe, object-oriented development

Node.js for executing TypeScript code

Optional: Webpack, npm, GitHub for project management



SYSTEM STRUCTURE
Interfaces

IPartecipante – Represents a participant with personal info and course enrollment method.

ICorso – Represents a training course with enrolled participants.

IAzienda – Represents a partner company with job positions and a method to offer positions.

Classes

Participant – Implements IPartecipante, manages participant info and course enrollment.

Corso – Implements ICorso, manages course details and participant list.

Azienda – Implements IAzienda, manages company info and job offers to participants.


License

This project is MIT Licensed.
