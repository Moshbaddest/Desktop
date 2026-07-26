const express = require ('express');
const app = express();
const port = 3000;

app.use(express.json());

//DATABASE IN MEMORY

let students = [
    { id: 1, name: 'Temidayo Moshood',
         age: 30,
         course: 'Electrical Engineering'

    },

];
 let nextId = 2;

 //ADD NEW STUDENT
 app.post("/students", (req, res) => {
    const { name, age, course } = req.body;
   if (!name || !age || !course) {
        return res.status(400).json({ error: 'Name, age, and course are required' });
    }
    const newStudent = { id: nextId++, name, age, course };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

 //GET
t("/students", (req, res) => {
    res.json(students);
});



app.get("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
}); 
  
//PUT update student
app.put("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);
    return res.status(404).json({ error: 'Student not found' });
    const { name, age, course } = req.body;

    students[studentIndex] = { id: studentId, name, age, course };
    res.json(students[studentIndex]);
});

//DELETE delete student
app.delete("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);   
    if (studentIndex === -1) {
        return res.status(404).json({ error: 'Student not found' });
    }
    const deletedStudent = students.splice(studentIndex, 1);
    res.json(
{ message: 'Student deleted successfully', student: deletedStudent[0] }
    );
});

//SERVER 
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
