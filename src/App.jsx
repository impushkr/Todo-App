import { useState } from 'react'
import Form from "./components/Form"
import List from "./components/List"
import Search from './components/Search'
import './App.css'

function App() {
  const[input,setInput]=useState("");
  const[todos,setTodos]=useState([]);

  function handlesubmission(e){
    e.preventDefault()
    const newtodo={
      id : Date.now(),
      task: input,
      completed: false
    }

    setTodos([...todos,newtodo]);
    setInput("");
  }
  
  function handlechange(e){
    setInput(e.target.value);
  }

  


  return (
   <>

   <div className='heading'><h1>Todo Application</h1></div>
   <div className='both'>

   <div className='Block'>

    <Form
    handlesubmit={handlesubmission}
    input={input}
    handlechange={handlechange}
    />
    
    <List
    todos={todos}
    setTodos={setTodos}
    />
    </div>

    <div className='Block'>
     <Search
     todos={todos}
     />
    </div>
    </div>

   </>
  )
}

export default App
