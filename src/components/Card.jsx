import React, { useState } from 'react'
import { EditIcon } from '../Icons/EditIcon'
import { Trash } from '../Icons/Trash'
import { useTodo } from '../utilities/context'

const Card = ({ todo }) => {
  const [isTodoEditable, setIsTodoEditable] = useState(false) // default: not editable
  const [todoMssg, setTodoMssg] = useState(todo.todoMsg)

  const { deleteTask, completedTask, updateTodo } = useTodo()

  // Toggle between edit and save
  const handleEdit = () => {
    if (isTodoEditable) {
      // Save changes
      updateTodo(todo.id, { ...todo, todoMsg: todoMssg })
    }
    setIsTodoEditable(!isTodoEditable) // toggle edit mode
  }

  return (
    <div className='w-[25rem] border-2 px-2 py-2 border-amber-50 grid grid-cols-7 items-center'>
      {/* Checkbox */}
      <input 
        type="checkbox" 
        onChange={() => completedTask(todo.id)} 
        checked={todo.completed} 
      />

      {/* Todo text input */}
      <input
        type="text"
        value={todoMssg}
        onChange={(e) => setTodoMssg(e.target.value)} 
        readOnly={!isTodoEditable}
        className={`text-xl col-span-4 font-mono ${todo.completed ? "line-through" : ""}`}
      />

      {/* Action buttons */}
      <div className='col-span-2 flex justify-end gap-5'>
        <button onClick={handleEdit}>
          <EditIcon />
        </button>
        <button onClick={() => deleteTask(todo.id)}>
          <Trash />
        </button>
      </div>
    </div>
  )
}

export default Card
