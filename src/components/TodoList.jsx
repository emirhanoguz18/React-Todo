import Todo from './Todo'
import '../App.css'
function TodoList({todos,deleteTodos,userUpdateTodo}) {
  

  return (
    <div className='todo-list'>
        {todos.map((todo)=><Todo todo={todo} key={todo.id} deleteTodos={deleteTodos} userUpdateTodo={userUpdateTodo}/>)}
    </div>
  )
}

export default TodoList