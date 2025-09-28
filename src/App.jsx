import { useState } from 'react'
import './index.css'
import TodoList from './components/TodoList'
import TodoInput from './components/TodoInput'

function App() {
  //state for all to-dos stored in array
  const [todos, setTodos] = useState([])
  //state for input
  const [todoValue, setTodoValue] = useState('')
  //state to check if we're editing a pre-existing item
  const [editingIndex, setEditingIndex] = useState(null)

  const handleAddTodos = (todo) => {

    if (editingIndex !== null) {
      const newTodos = [...todos]
      newTodos[editingIndex] = todo
      setTodos(newTodos)
      setEditingIndex(null)
    } else {
      setTodos([...todos, todo]);
    }
    setTodoValue('')
  }

  const handleDeleteTodos = (indexToDelete) => {
    const newTodos = todos.filter((todo, index) => {
      return index !== indexToDelete
    })
    setTodos(newTodos)
  }

  const handleEditTodos = (indexToEdit) => {
    const todoToEdit = todos[indexToEdit]
    setTodoValue(todoToEdit)
    setEditingIndex(indexToEdit)  
  }

  return (
    <>
      <TodoInput 
        handleAddTodos={handleAddTodos}
        todoValue={todoValue}
        setTodoValue={setTodoValue}
      />
      <TodoList 
        todos={todos} 
        handleDeleteTodos={handleDeleteTodos} 
        handleEditTodos={handleEditTodos}
      />
    </>
  )
}

export default App
