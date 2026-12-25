# Student Enrollment Form (JsonPowerDB)

A serverless interactive web form built using **HTML5**, **Bootstrap 5**, **jQuery**, and **JsonPowerDB (JPDB)** for the Login2Xplore micro project.

## Database Details
- **Database Name:** `SCHOOL-DB`
- **Relation Name:** `STUDENT-TABLE`
- **Primary Key:** `Roll-No`
- **Fields:** `Roll-No`, `Full-Name`, `Class`, `Birth-Date`, `Address`, `Enrollment-Date`

## Features
- On page load or reset, only the `Roll-No` field is enabled and focused; all other fields and control buttons remain disabled.
- Entering a new `Roll-No` enables all input fields along with the **Save** and **Reset** buttons.
- Entering an existing `Roll-No` fetches and displays the record, keeps `Roll-No` disabled, and enables the **Update** and **Reset** buttons.
- Client-side validation ensures no field is left empty before saving or updating data.

## Benefits of Using JsonPowerDB
- **Simplest to use:** Serverless architecture with minimal backend setup.
- **Fast & Lightweight:** High-performance, real-time, schema-free JSON-based database.
- **Multi-mode DBMS:** Built-in REST APIs and `jpdb-commons.js` simplify frontend integration.

## Setup Instructions
1. Clone or download this repository.
2. Open `index.js` and replace `YOUR_CONNECTION_TOKEN` with your JsonPowerDB connection token from the Login2Xplore dashboard.
3. Open `index.html` in any web browser to run the form.
