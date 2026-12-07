
import React, { useState } from 'react'

const TodoCard = ({todo, updateTodoStatus,deleteTodo,editTodo}) => {
  const[isEdit,setIsEdit] = useState(false);
  const[todoName,SetTodoName] = useState(todo.todoName);
  const[toodDes,SetTodoDes] = useState(todo.todoDescription);

  const handleUpdate = ()=>{
    editTodo(todoName,toodDes,todo.id);
    setIsEdit(false);
  }

  return (
    <div className='TodoCard'>
      {
        isEdit ?(
          <div className='edit-section'>
            <h3 className='edit-title'>Name</h3>
            <input
              className='edit-input'
              type="text"
              value={todoName}
              onChange={(e)=>(SetTodoName(e.target.value))}
            />

            <p className='edit-description'>Description</p>
            <input
              className='edit-input'
              type="text"
              value={toodDes}
              onChange={(e)=>(SetTodoDes(e.target.value))}
            />

            <button className='update-btn' onClick={handleUpdate}>Update</button>
          </div>
        ):(
          <div className='todo-content'>
            <h3 className='todo-name'>Name:{todo.todoName}</h3>
            <p className='todo-description'>Description:{todo.todoDescription}</p>
          </div>
        )
      }

      <div className='status-section'>
        <label>Status: git init</label>

        <select
          className='status-select'
          value={todo.status}
          onChange={(e)=>(updateTodoStatus(e.target.value,todo.id))}
        >
          <option value="Not Completed">Not Completed</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className='Btn'>
        <button className='edit-btn' onClick={()=>(setIsEdit(true))}>Edit</button>
        <button className='delete-btn' onClick={()=>{deleteTodo(todo.id)}}>Delete</button>
      </div>
    </div>
  )
}

export default TodoCard
