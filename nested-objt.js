const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};

student.physics.marks = 35; // Update marks
console.log(student.physics.marks); // Output: 35