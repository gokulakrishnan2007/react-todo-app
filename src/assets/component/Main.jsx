import React from 'react'
import TodoCard from './TodoCard'

const Main = ({todos, updateTodoStatus, setFilter, filter,deleteTodo,editTodo}) => {
  return (
    <>
      <div className='main'>
        <div className='top'>
          <h2>My Todos</h2>
        </div>

        <div className='filter'>
          <label>Status Filter:</label>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className='Select'
          >
            <option value="All">All</option>
            <option value="Completed">Completed</option>
            <option value="Not Completed">Not Completed</option>
          </select>
        </div>
      </div>

      {
        todos.length === 0 ?
        <h1 className='empty-message'>Welcome To Todos App!</h1>
        :
        <div className='Todo-Con'>
          {
            todos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                updateTodoStatus={updateTodoStatus}
                deleteTodo={deleteTodo}
                editTodo={editTodo}
              />
            ))
          }
        </div>
      }
    </>
  )
}

export default Main