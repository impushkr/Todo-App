import Item from "./Item"
export default function List({todos,setTodos}){

     function deletetodo(id){
   setTodos(todos.filter(item=>item.id !== id))
  }

    return(
   
    <ul>

      {todos.map((item)=>(
       <Item 
       item={item}
       deletetodo={deletetodo}
       />
            
       ))}

    </ul>
    

    

    
)
}