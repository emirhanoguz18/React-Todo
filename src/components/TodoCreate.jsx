import '../App.css'
import { useState } from 'react';

function TodoCreate({updateTodos}) {
    const [todo, setTodo] = useState(``);

    return (
    <div className='todo-create'>
        <h1>Todo List</h1>
        <input type="text" value={todo} placeholder='Enter ToDo' onChange={(e)=>setTodo(e.target.value)}/>
        <button onClick={()=>{updateTodos(todo);setTodo(``)}}>New todo</button>
    </div>
  )
}

export default TodoCreate