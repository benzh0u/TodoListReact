import React, {useState} from 'react'

export default function TodoInput(props) {

    const {handleAddTodos, todoValue, setTodoValue} = props

    const submitTodo = (e) => {
        if (todoValue.trim()) {  
            props.handleAddTodos(todoValue);
            setTodoValue('');
        }
    }

    return (
        <header>
            <input 
                value={todoValue} 
                onChange={(e) => setTodoValue(e.target.value)}
                placeholder="Enter todo..."
            />
            <button onClick={submitTodo}>
                Add
            </button>
        </header>
    )
}
