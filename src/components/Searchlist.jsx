export default function Searchlist({resultTodo}){
    return(
        <div >
        
         <ul>
           {resultTodo.map(todo =>
            (
              <li >{todo.task}</li>
            ))}
         </ul>
        
        </div>
    )
}