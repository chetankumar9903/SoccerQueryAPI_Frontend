# SoccerQueryUI — Angular Frontend for SoccerQueryAPI (AI-Powered SQL Query Engine)

This project is the **frontend UI** for the [SoccerQueryAPI](https://github.com/chetankumar9903/SoccerQueryAPI) backend.  
It provides a clean, responsive interface built with **Angular 20** and **Angular Material** to interact with an AI-powered query generation and execution system.

---

## Overview

SoccerQueryUI lets users:
- Ask natural language questions (e.g. _"Show top 5 players by overall rating"_)
- See the **AI-generated SQL query** produced by the backend (`GenerateSqlAsync`)
- Execute the SQL safely through the backend validator
- View **query results** and performance metrics (API & DB time)
- Optionally **bypass validation** (for developer testing)
- Download the generated SQL query

It works in tandem with your backend service:
> [SoccerQueryAPI (ASP.NET Core + Semantic Kernel + SQLite)](https://github.com/chetankumar9903/SoccerQueryAPI)

---

## Project Setup

### 1. Clone and run the backend (required)

```bash
git clone https://github.com/chetankumar9903/SoccerQueryAPI.git
cd SoccerQueryAPI
```
Follow the instructions in that repository’s README to configure and run the backend API first.

Make sure it’s running on https://localhost:7241.

### 2. Clone this frontend repository
```bash
git clone https://github.com/chetankumar9903/SoccerQueryAPI_Frontend.git
cd SoccerQueryAPI_Frontend
```

### 3. Install dependencies

Make sure you have Node.js ≥ 18 and Angular CLI ≥ 17 installed

```bash
npm install
```

### 4. Start the development server
```bash 
ng serve
```

Then open your browser at
👉 http://localhost:4200

---
### Note:
The frontend expects the backend API to be running at
```bash
https://localhost:7241/api/Query
``` 
You can modify this in 
``` src/app/services/queryservice.ts ``` if your backend runs elsewhere.

## UI Overview
### Home Page

 - Question Input: A textarea to enter natural-language queries.
 - Buttons:
   - Generate SQL
   - Execute SQL
   - Generate & Execute
   - Download SQL
   - Clear All

 - SQL Section: Displays the cleaned SQL (from backend) and the executed version (with limit).
 - Results Table: Dynamically renders rows and columns returned from the API.

 - Timing Info: API and DB execution time (in milliseconds/seconds).

 - Bypass Checkbox: For admin/developer mode only.
