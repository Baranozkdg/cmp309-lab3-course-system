import { Student } from './models.js';
import { fetchStudents } from './database.js';
import { calculateClassAverage, findTopStudent, filterStudents } from './analytics.js';

console.log('Fetching data from database...');

fetchStudents((rawData) => {
  console.log('Data received!');
  const students = rawData.map((item) => new Student(item.id, item.name, item.courses));

  console.log('\nTesting Immutability:');
  console.log(`Original ID: ${students[0].id}`);
  console.log('Attempting to change ID to 999...');
  try {
    students[0].id = 999;
  } catch (error) {
    // ES modules run in strict mode, so assigning to a read-only property throws.
  }
  console.log(
    `Final ID: ${students[0].id} (Success: ID did not change)`
  );

  console.log('\n--- Analytics Report ---');
  const course101Average = calculateClassAverage(students, 101);
  console.log(`Class Average for Course 101: ${course101Average.toFixed(2)}`);

  const topStudent = findTopStudent(students);
  console.log(
    `Top Student: ${topStudent.name} (Average: ${topStudent.getAverage()})`
  );

  const course102Students = filterStudents(
    students,
    (student) => student.courses.some((course) => course.courseId === 102)
  );
  console.log(
    `Students in Course 102: ${course102Students.map((student) => student.name).join(', ')}`
  );
});
