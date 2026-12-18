# Lab 3 — University Course Management System

**Student:** Baran Ozakdag (230408039@st.biruni.edu.tr)

## File organization

```
lab3/
├── models.js      Student class with an immutable id (Object.defineProperty)
├── database.js    fetchStudents(callback) simulated API with a 2-second setTimeout
├── analytics.js   calculateClassAverage, findTopStudent, filterStudents
├── main.js        Entry point that fetches data and prints the report
├── package.json   Sets "type": "module" and a start script
└── README.md
```

## How to run

```bash
npm start
# or: node main.js
```

The script waits two seconds for the simulated database, then prints the immutability test and the
analytics report.

## What each file does

- **models.js** — `Student` accepts `id`, `name` and `courses`. Inside the constructor,
  `Object.defineProperty(this, 'id', { value: id, writable: false, configurable: false })` makes
  the id read-only and non-configurable. `addCourse` adds a new course by creating a new array,
  and `getAverage` reduces the grades to their mean.
- **database.js** — `fetchStudents(callback)` waits 2000 ms with `setTimeout` and then calls the
  callback with the raw student array. Each call receives fresh copies of the data.
- **analytics.js** — `calculateClassAverage` filters the students' grades for a course and reduces
  them; `findTopStudent` uses `.reduce()` to compare `getAverage()` results; `filterStudents` is a
  higher-order function that accepts any predicate.
- **main.js** — calls `fetchStudents`, converts raw objects into `Student` instances, tries
  `students[0].id = 999` inside a `try/catch` (ES modules are strict mode, so the assignment
  throws a `TypeError` and the id stays `1`), then prints the course 101 average, the top student
  and the students enrolled in course 102.

## Expected output

```
Fetching data from database...
Data received!

Testing Immutability:
Original ID: 1
Attempting to change ID to 999...
Final ID: 1 (Success: ID did not change)

--- Analytics Report ---
Class Average for Course 101: 73.33
Top Student: Ali (Average: 87.5)
Students in Course 102: Ali, Zeynep, Ahmet
```

> Note: the sample output in the assignment sheet named Zeynep as the top student, but the
given data makes Ali's average 87.5 and Zeynep's 82.5. The code follows the specification
"the Student object with the highest overall average", so it reports Ali.

## Challenges

1. **Read-only id in strict mode.** Because ES modules run in strict mode, assigning to the
   read-only `id` throws a `TypeError`. I wrapped the attempted assignment in `try/catch` so the
   program can prove the immutability and continue printing the report.
2. **Asynchronous callback flow.** `fetchStudents` uses a callback instead of a Promise, so all
   report logic had to live inside the callback after converting the raw data to `Student`
   objects.
3. **Top student with reduce.** `findTopStudent` needed an initial comparison without an extra
   loop; reducing with a comparison of `getAverage()` kept the function pure and short.
4. **Higher-order filtering.** Writing `filterStudents` to accept a `criteriaFn` keeps the
   analytics module generic instead of hard-coding the course 102 rule.
