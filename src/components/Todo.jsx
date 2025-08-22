import React from 'react'
import { useState, useEffect } from 'react'
import '../assets/css/Todo.css'


const Todo = () => {
 const [tasks, setTasks] = useState([])
 const[priority, setPriority] = useState('')
 const[todos, setTodos] = useState([])


//LOAD TODOS FROM LOCAL STORAGE AND SET THEM TO STATE
    useEffect(() => {
        const savedTodos = localStorage.getItem('todos')

        if (savedTodos) {
            setTodos(JSON.parse(savedTodos))
        }
    }, []);

//SAVE TODOS TO LOCAL STORAGE WHEN THERES CHANGE
    useEffect(() => {
        localStorage.setItem('todos',JSON.stringify(todos))
    },[todos]);


//ADD TODO

 const addTodo =() =>{
    if (tasks.trim() ===''){
        return (
            alert('Please enter a task')
        );
    };

    const newTodo ={
        text: tasks.trim(),
        completed: false,
        priority, 
    };

    setTodos([...todos, newTodo]);
    setTasks('');
    setPriority('Medium');
  };

    const triggerCompleted = (index) => {
     const updatedTodos = [...todos];
     updatedTodos[index].completed = !updatedTodos[index].completed;
     setTodos(updatedTodos);
    };

    const deleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
   };


  return (
    <div className="app">
      <h1>To-Do List</h1>
      <div className="input-section">
        <input
          value={tasks}
          onChange={(e) => setTasks(e.target.value)}
          placeholder="Enter your tasks here jor"
        />
        <select className="dropdown" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map((todo, index) => (
            <li key={index} style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                marginButtom:'0.5rem',
            }}>
            <strong>[{todo.priority}]</strong> {todo.text}
            <button onClick={() => triggerCompleted(index)} style={{ marginLeft: '1rem' }}>
            {todo.completed ? 'Undo' : 'Complete'}
            /</button>
            <button onClick={() => deleteTodo(index)} style={{ marginLeft: '0.5rem' }}>
            DELETE TASK
            </button>
            </li>
        ))}
      </ul>
    </div>
  )
};

export default Todo