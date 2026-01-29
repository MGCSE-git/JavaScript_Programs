// JavaScript program to compute total marks and grade for n students (user input version)
let res = document.getElementById("demo");
// Array to hold student objects
let students = [
  { name: "Alice", marks: [85, 90, 78] },
  { name: "Bob", marks: [65, 70, 60] },
  { name: "Charlie", marks: [95, 92, 88] },
  { name: "David", marks: [45, 55, 50] }
];

// Function to compute total and grade
function calculateResults(students) {
    let stNum = students.length;
    
    for(let i=0; i < stNum; i++) {
        let markNum = students[i].marks.length;
        students[i].total = 0;
        for(let j=0; j < markNum; j++) {
            
            if(typeof students[i].marks[j] !== 'number' || students[i].marks[j] < 0 || students[i].marks[j] > 100) {
                console.log(`Invalid marks for ${students[i].name}. Please enter marks between 0 and 100.`);
                return;
            }
            students[i].total = students[i].total + students[i].marks[j];  
        }
            let l = students[i].marks.length;
            students[i].average = students[i].total/l;
               
        let avg = students[i].average;
        // Determine grade based on total marks
        if(avg >=90) {
            students[i].grade = 'A';
        } else if(avg >= 80) {
            students[i].grade = 'B';
        } else if(avg >= 70) {
            students[i].grade = 'C';
        } else if(avg >= 60) {
            students[i].grade = 'D';
        }
        else if(avg >= 50) {
            students[i].grade = 'E';
        }
        else {
            students[i].grade = 'F';
        }
    }
  
}

// Calculate results
calculateResults(students);

// Display results

//console.log("Student Results:");
students.forEach(student => {
  res.innerHTML += `Name: ${student.name}<br>`;
  res.innerHTML += `Marks: ${student.marks.join(", ")}<br>`;
  res.innerHTML += `Total: ${student.total}<br>`;
  res.innerHTML += `Average: ${student.average.toFixed(2)}<br>`;
  res.innerHTML += `Grade: ${student.grade}<br>`;
  res.innerHTML += "---------------------------<br>";
    /*console.log(`Name: ${student.name}`);
  console.log(`Marks: ${student.marks.join(", ")}`);
  console.log(`Total: ${student.total}`);
  console.log(`Grade: ${student.grade}`);
  console.log("---------------------------");*/
});
