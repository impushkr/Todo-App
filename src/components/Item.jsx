import { useState } from "react";
export default function Item({item , deletetodo}){
    
    const[isChecked,setIsChecked]=useState(false);
    
    function change(){
    setIsChecked(!isChecked);
    }

    return(
        <>
        <div className="listblock">

            <div className="list" >
            <input 
            type="checkbox"
            onChange={change}
            />

             <li className={ isChecked ? 'line':''}>
               {item.task}
             </li>
            </div>
             <button className="deletebtn" onClick={()=>deletetodo(item.id)}>
                <img src="/bin.png" alt="delete"/>
            </button>

        </div>
        </>
    )

}