import React, { useState } from 'react'

const Header = ({addTodo}) => {
  const[todoName,SetTodoName] =useState("");
  const[toodDes,SetTodoDes]=useState("");

  const handleSubmit =() =>{
    addTodo(todoName,toodDes);
    SetTodoName("");
    SetTodoDes("");
  }

  return (
    <>
    <div className='header'>
        <input className='todo-input' type="text" placeholder='Todo Name' value={todoName} onChange={(e)=>(SetTodoName(e.target.value))} />

        <input className='todo-input' type="text" placeholder='Todo Description' value={toodDes} onChange={(e)=>(SetTodoDes(e.target.value))}/>

        <button className='add-btn' onClick={handleSubmit}>Add Todo</button>
    </div>
    </>
  )
}

export default Header