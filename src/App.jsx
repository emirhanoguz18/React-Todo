import { useState } from 'react'
import './App.css'
import TodoCreate from './components/TodoCreate'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([]);
  const updateTodos=(newTodo)=>{ //add new todo
    if(!newTodo.trim()) return;
    const todo={id: Date.now(),value:newTodo}
    setTodos([...todos,todo]);
  }
  const deleteTodos=(deleteTodoId)=>{
    setTodos(todos.filter((todo)=>{ 
      return todo.id!==deleteTodoId;
    }))
  }
  const userUpdateTodo=(updatedTodo)=>{ //update todo
    setTodos(todos.map((todo)=>{
        return (todo.id!==updatedTodo.id? todo:  {id:todo.id,value:updatedTodo.value});
    }))
  }
  
  return (
    <>
    <TodoCreate updateTodos={updateTodos}/>
    <TodoList todos={todos} deleteTodos={deleteTodos} userUpdateTodo={userUpdateTodo}/>    
      
    </>
  )
}

export default App
