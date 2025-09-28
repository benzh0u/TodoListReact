import React from 'react'
import TodoCard from './TodoCard'

export default function TodoList({todos, handleDeleteTodos, handleEditTodos}) {
  
  return (
    <ul className='main'>
      {todos.map((todos, todosIndex) => {
        return(
          <TodoCard 
            key={todosIndex}
            index={todosIndex}
            handleDeleteTodos={handleDeleteTodos}
            handleEditTodos={handleEditTodos}
          >
            {todos}
          </TodoCard>
        )
      })}
    </ul>
  )
}
