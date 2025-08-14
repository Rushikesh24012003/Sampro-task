import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';

function DemoTable() {

     const [students,setStudents] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8000/getStudents')
        .then((res) => res.json())
        .then((data) => setStudents(data))
        .catch((err) => console.log("error fetching students : "))
    } ,[])


  return (
    <>
         <div style={{padding:"20px"}}>
            <h2>Students list : </h2>
            <table  cellPadding={8} style={{border:"1px solid black" , borderCollapse:"collapse", width:"100%" , margin:"auto"}}>
                <thead>
                    <tr style={{backgroundColor:"gray"}}>
                     <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Password</th>
                    </tr>
                </thead>
                <tbody>
                   
                   {
                    students.length > 0 ? (
                        students.map((stu) =>(
                            <>
                            <tr >
                                <td>{stu.id}</td>
                                <td>{stu.name}</td>
                                <td>{stu.email}</td>
                                <td>{stu.password}</td>
                            </tr>
                            </>
                        ))
                    ) : (
                        <tr>
                            <td>data not found</td>
                        </tr>
                    )
                   }
                        
                </tbody>
            </table>

            <br /><br />

            <button style={{border:"1px solid black" , backgroundColor:"lightblue"}}>ADD Student</button>
            <br /><br />
            <button style={{border:"1px solid black" , backgroundColor:"lightblue"}}>UPDATE Student</button>
            <br /><br />
            <button style={{border:"1px solid black" , backgroundColor:"lightblue"}}>DELETE Student</button>
            <br /><br />



        </div>
    
    </>
  )
}

export default DemoTable
