import { useState } from "react"
import Searchlist from "./Searchlist"
export default function Search({todos}){
    const[input,setInput]=useState("")
    const[resultTodo,setResultTodo]=useState([])

    function handlesubmit(item){
        item.preventDefault()
        setResultTodo(todos.filter(todo=>
             todo.task.toLowerCase()==input.toLowerCase()))
        
        
    }

    function handlechange(e){
        setInput(e.target.value);
    }

    return(
        <>
        <form onSubmit={handlesubmit}>
            <input 
            type="text"
            className="searchbar"
            placeholder="Search Todo"
            value={input}
            onChange={handlechange}
             />
            <button className="btn">Search</button>
        </form>

       <Searchlist
       resultTodo={resultTodo}/>
        </>
    )
}