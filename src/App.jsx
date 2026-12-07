
import React, { useState } from 'react'
import Header from './assets/component/Header'
import './App.css'
import Main from './assets/component/Main'

const App = () => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("All");

  const addTodo = (name, desc) => {
    setTodos([...todos, {
      id: Date.now(),
      todoName: name,
      todoDescription: desc,
      status: "Not Completed"
    }]);
  }

  const deleteTodo = (todoId) => {
    const newTodos = todos.filter((todo) => todo.id != todoId);
    setTodos(newTodos);
    console.log(newTodos);
  }

  const updateTodoStatus = (todoStatus, todoId) => {
    setTodos(todos.map((todo) =>
      todo.id === todoId
        ? { ...todo, status: todoStatus }
        : todo
    ));
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "All") return true;
    return todo.status === filter;
  });

  const editTodo = (newName, newDesc, todoId) => {
    setTodos(todos.map((todo) =>
      todo.id == todoId
        ? {
            ...todo,
            todoName: newName,
            todoDescription: newDesc
          }
        : todo
    ));
  }

  return (
    <>
      <div className='Container'>
        <h1>My Todo</h1>

        <Header addTodo={addTodo}/>

        <Main
          todos={filteredTodos}
          updateTodoStatus={updateTodoStatus}
          setFilter={setFilter}
          filter={filter}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      </div>
    </>
  )
}

export default App
