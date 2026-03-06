import React, {useState} from "react";

function AddStudent({addStudent}){

const [name,setName]=useState("");
const [roll,setRoll]=useState("");

const handleSubmit=(e)=>{
e.preventDefault();

const student={
id:Date.now(),
name:name,
roll:roll
};

addStudent(student);

setName("");
setRoll("");
};

return(

<div className="container">
<div className="card">

<h2>➕ Add Student</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Enter Student Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="text"
placeholder="Enter Roll Number"
value={roll}
onChange={(e)=>setRoll(e.target.value)}
/>

<button>Add Student</button>

</form>

</div>
</div>

);
}

export default AddStudent;