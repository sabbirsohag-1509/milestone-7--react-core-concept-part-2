import { use } from "react"
import Todo from "./11-Todo"

export default function Todos({todosPromise}){

    const todos = use(todosPromise)
    console.log(todos)

    return(
        <div className="card"> 
            <h2>Overall All Todos are - {todos.length}</h2>
            {
                todos.map(todo => <Todo todo={todo}> </Todo>)
            }
        </div>
    )
}