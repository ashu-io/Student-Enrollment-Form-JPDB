# Student Enrollment Form (JsonPowerDB)

## Description
A serverless interactive web form built using **HTML5**, **Bootstrap 5**, **jQuery**, and **JsonPowerDB (JPDB)** as part of the Login2Xplore micro project. The application allows users to store, retrieve, and update student enrollment records directly in a real-time, schema-free JSON database.

- **Database Name:** `SCHOOL-DB`
- **Relation Name:** `STUDENT-TABLE`
- **Primary Key:** `Roll-No`
- **Input Fields:** `Roll-No`, `Full-Name`, `Class`, `Birth-Date`, `Address`, `Enrollment-Date`

## Benefits of using JsonPowerDB
- **Simplest to use:** Serverless architecture requiring minimal backend setup and zero server-side coding.
- **Fast & Lightweight:** High-performance, real-time, schema-free JSON-based database built for low-latency operations.
- **Multi-mode DBMS:** Built-in REST APIs and the `jpdb-commons.js` library simplify frontend integration.
- **Low Development Cost:** Rapid prototyping and easy maintenance with direct browser-to-database communication.

## Release History
- **v1.0.0 (25 December 2026):**
  - Initial release of the Student Enrollment Form web application.
  - Added full JPDB integration (`GET_BY_KEY`, `PUT`, and `UPDATE` commands) using `jpdb-commons.js`.
  - Implemented form state controls (`Save`, `Update`, `Reset`) and client-side validation for empty fields.

## Scope of Functionalities
- On page load or reset, only the `Roll-No` field is enabled and focused; all other fields and control buttons remain disabled.
- Entering a new `Roll-No` enables all input fields along with the **Save** and **Reset** buttons.
- Entering an existing `Roll-No` fetches and displays the record, keeps `Roll-No` disabled, and enables the **Update** and **Reset** buttons.
- Validates that no input field is left empty before saving or updating a record.

## Project Status
Completed (Micro Project Submission – Introduction to JsonPowerDB V2.0).

## Setup Instructions
1. Clone or download this repository.
2. Open `index.js` and replace `YOUR_CONNECTION_TOKEN` with your JsonPowerDB connection token from the Login2Xplore dashboard.
3. Open `index.html` in any web browser to run the form.
