/* Function for Student Score Analysis */
let students = [
    { name: 'Alice', age: 22, scores: [78, 85, 92] },
    { name: 'Bob', age: 20, scores: [88, 90, 76] },
    { name: 'Charlie', age: 21, scores: [95, 80, 85] }
];

function analyzeStudents(studentList) {
    let topStudent = "";
    let highestAvg = 0;

    studentList.forEach(student => {
        let avg = student.scores.reduce((a, b) => a + b, 0) / student.scores.length;
        if (avg > highestAvg) {
            highestAvg = avg;
            topStudent = student.name;
        }
    });

    console.log("\nTask 3: Student Analysis");
    console.log(`Top Student: ${topStudent} with an average score of ${highestAvg.toFixed(2)}`);
}

analyzeStudents(students);