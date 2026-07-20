let students = [
    {name: "Michelle", marks: 95},
    {name: "John", marks: 82},
    {name: "Anu", marks: 76}
];

students.push({name: "Rahul", marks: 98});

let highest = students[0];

for (let i = 1; i < students.length; i++) {
    if (students[i].marks > highest.marks) {
        highest = students[i];
    }
}

console.log(highest);