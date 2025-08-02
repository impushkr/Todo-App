export default function Form({handlesubmit,input,handlechange}){
    return(
        <>
        <form onSubmit={handlesubmit}>
            <input 
            type="text"
            value={input}
            onChange={handlechange}
            className="searchbar"
            placeholder="Add New Todo" 
            />
            <button className="btn">Add</button>

        </form>
        </>
    )
}