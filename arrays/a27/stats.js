const PASS_GRADE = 5;
const MIN_GRADE = 0;
const MAX_GRADE = 10;

const students = [
  { name: "Lucía", grade: 8.5 },
  { name: "Carlos", grade: 4.2 },
  { name: "Marta", grade: 10 },
  { name: "Pablo", grade: 6.7 },
  { name: "Elena", grade: 3.9 },
  { name: "Javier", grade: 7.3 },
  { name: "Sofía", grade: 5 },
];

// 1. Nota media con reduce (0 si el array está vacío para evitar dividir entre 0).
const getAverageGrade = (list) =>
  list.length === 0
    ? 0
    : list.reduce((sum, student) => sum + student.grade, 0) / list.length;

// 2. Estudiantes aprobados con filter.
const getPassedStudents = (list) =>
  list.filter((student) => student.grade >= PASS_GRADE);

// 3. Nombres con map.
const getNames = (list) => list.map((student) => student.name);

// 4. ¿Hay algún 10? con some.
const hasPerfectGrade = (list) =>
  list.some((student) => student.grade === MAX_GRADE);

// 5. ¿Todas las notas están entre 0 y 10? con every.
const areAllGradesValid = (list) =>
  list.every(
    (student) => student.grade >= MIN_GRADE && student.grade <= MAX_GRADE
  );

// 6. Estudiante con la nota más alta (reduce, sin ordenar ni mutar el array).
const getTopStudent = (list) =>
  list.length === 0
    ? null
    : list.reduce((top, student) => (student.grade > top.grade ? student : top));

// --- Resultados ---
const passed = getPassedStudents(students);

console.log("Nota media:", getAverageGrade(students).toFixed(2));
console.log("Aprobados:", passed);
console.log("Nombres de los aprobados:", getNames(passed));
console.log("¿Hay algún 10?:", hasPerfectGrade(students));
console.log("¿Todas las notas son válidas (0-10)?:", areAllGradesValid(students));
console.log("Nota más alta:", getTopStudent(students));