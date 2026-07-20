let students = [
    {name: "Michelle", marks: 95},
    {name: "John", marks: 82},
    {name: "Anu", marks: 35},
    {name: "Rahul", marks: 88}
];

for (let i = 0; i < students.length; i++) {

    if (students[i].marks < 40) {
        continue;
    }

    console.log(students[i]);
}