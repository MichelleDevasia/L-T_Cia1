let students = [
    {name: "Michelle", marks: 95},
    {name: "John", marks: 82},
    {name: "Anu", marks: 76},
    {name: "Rahul", marks: 98}
];

students.pop();

students.sort((a, b) => a.marks - b.marks);

console.log(students);