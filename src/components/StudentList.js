import React from "react";

function StudentList({students}){

return(

<div className="container">
<div className="card">

<h2>📋 Student List</h2>

{students.length===0 ? (

<p>No students available</p>

):(

<ul>

{students.map((student)=>(
<li key={student.id}>
👨‍🎓 {student.name} - {student.roll}
</li>
))}

</ul>

)}

</div>
</div>

);

}

export default StudentList;