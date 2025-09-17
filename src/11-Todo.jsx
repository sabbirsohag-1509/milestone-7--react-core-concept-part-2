
export default function Todo({todo}){

    console.log(todo)
    return(
        <div className="card"> 
            <h4>Id: {todo.id}</h4>
            <h5>Title: {todo.title}</h5>
        </div>
    )
}