import React, { useState } from 'react';


const App = () => {
  const [value,setValue] = useState("");
  const [tasks,setTasks] = useState([]);

  const handleChange = (event) => {
    setValue(event.target.value);
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (value)
    {
      setTasks([...tasks, value]);
      setValue("");
    }
  }

  const handleDelete = (element) =>
    {
      setTasks(tasks.filter(task => task !== element));
    }
  
  return (
    <div>
      <h1>Task Manager</h1>
      <form onSubmit={handleSubmit}>
          <input type='text' value={value} onChange={handleChange} />
          <button type='submit'>Add Task</button>
      </form>
      <ul>
         {tasks.map((element, index) => (
            <li key={index}>
            {element}
            <button onClick={() => handleDelete(element)}>Delete</button>
            </li>
         ))}
      </ul>
    </div>


)
}

export default App
