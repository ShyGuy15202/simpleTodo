import React, { useState } from 'react'
import Card from './components/Card'
import {Context} from './utilities/context'

const App = () => {
  const [theme,settheme]=useState('dark')
  const [inputVal,setinputVal]=useState('')
  const [todos,settodos]=useState([])
  const addTask=(todo)=>{
    settodos((prevVal)=>[...prevVal, {id:Math.random(),todoMsg:inputVal,...todo}])
    setinputVal('')}
  const deleteTask=(id)=>{
    settodos((e)=>e.filter((task)=>task.id!==id))
  }
  const updateTodo=(id,todoMsg)=>{
    settodos((e)=>e.map((task)=>id===task.id ? todoMsg : task))
  }
  const completedTask=(id)=>{
    settodos((e)=>e.map((task)=>task.id===id ? {...task,completed:!task.completed}:task
    ))
  }
  return (
    <Context.Provider value={{theme,todos,addTask,deleteTask,updateTodo,completedTask}}>
    <div className='w-full h-screen overflow-hidden bg-[#212121] text-white'>
    <h1 className='text-3xl text-center mt-5'>
      To do List
    </h1>
    <div className='w-full mt-5 flex justify-center gap-5' > 
      <input type="text" value={inputVal}  onChange={(e)=>setinputVal(e.target.value)}  className='w-72 bg-amber-50 p-2 text-[#212121]'/>
      <input type="button" onClick={addTask} value="Add" className='bg-green-700  p-2.5' />

    </div>
    
    {/* Card Wrapper */}
    <div className='w-full mt-5 flex items-center flex-col justify-center bg-amber-800' > 
      {todos.map((e)=>
      <Card todo={e} />
      )}
    </div>
    </div>
    </Context.Provider>
  )
}

export default App