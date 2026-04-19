import React, { useState } from 'react'
import './ToDo.css'

function ToDoList() {
    const [tasks, setTasks] = useState(['Task 1', 'Task 2', 'Task 3'])
    const [newTask, setnewTask] = useState('')

    function handleChange(e){
        setnewTask(e.target.value)
    }
    

    function addTask(){
        if(newTask.trim() !== ""){
            setTasks([...tasks, newTask])
            setnewTask('')
        }
    }

    function deleteTask(index){
    setTasks(tasks.filter((_, i) => i !== index))
    }
  return (
    <div className="container">
      <div className="card">
        <h1>ToDo List</h1>

        <div className="input-group">
          <input
            type="text"
            placeholder="Yeni task əlavə et..."
            value={newTask}
            onChange={handleChange}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul className="list">
            {
                tasks.map((task ,index) => (
                    <li key={index}>
                        <span>{task}</span>
                        <button className='delete' onClick={() =>{deleteTask(index)}}>Delete</button>
                    </li>
                ))
            }
         
        </ul>
      </div>
    </div>
  )
}

export default ToDoList