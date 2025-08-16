import { createContext, useContext } from "react";

export const Context=createContext({
   todos:[{id:1,
    todoMsg:'first todo',
    completed:false}],
theme:'dark',
addTask:(todoMsg)=>{},
deleteTask:(id)=>{},
updateTodo:(id,todoMsg)=>{},
completedTask:(id)=>{}
})

export const useTodo=()=>{
    return useContext(Context)
}

// export const Todoprovider=context.Provider