import { useState } from "react";
import { CiCircleRemove } from "react-icons/ci";
import { GrUpdate } from "react-icons/gr";
import { FaCheck } from "react-icons/fa";


function Todo({todo,deleteTodos,userUpdateTodo}) {
  const [editAble,setEditAble]=useState(false);
  const [updatedTodo,setUpdatedTodo]=useState(``);
  const update=()=>{
    if(!updatedTodo.trim()) return;
    const updatedTodoObject={
      id:todo.id,
      value:updatedTodo
    }
    userUpdateTodo(updatedTodoObject);
    setEditAble(false)
  }

  return (
    <div className='todo-wrapper'>
      {editAble?<input type="text" value={updatedTodo} onChange={(e)=>setUpdatedTodo(e.target.value)} />:<span>{todo.value}</span>}
      <div className='todo-wrapper-div'> 
        <CiCircleRemove onClick={()=>{deleteTodos(todo.id)}}/>
        {editAble?  <FaCheck onClick={update}/>:<GrUpdate onClick={()=>{setEditAble(true);setUpdatedTodo(todo.value);}}/>}

      </div>
    </div>
  )
}

export default Todo