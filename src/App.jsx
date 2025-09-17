
import './App.css'
import Counter from './1-Counter'
import Bangladesh from './2-Runs'
import Users from './5-User'
import { Suspense } from 'react'
import Friends from './6-Friends'
import Posts from './8-Posts'
import Todos from './10-Todos'



const fetchUser = fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())

const friendsFetch = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json()
}

const postsFetch = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json()
}
const todosFetch = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos')
  return res.json()
}

function App() {

const friendsPromise = friendsFetch();
const postsPromise = postsFetch();
const todosPromise = todosFetch()

// 1.
  function handleClick (){
    alert ('Click Me button Clicked...')
  }

// 2.
  const handleClick2 = () => {
    alert ('Click me2 button is clicked..')
  }

// 3.
const handleClick4 = (num) => {
  const newNum = num + 5;

  alert (newNum);
}




  return (
    <>
      <h1>Vite + React</h1>

      {/* <Suspense fallback={<p>Loading....</p>}>  
        <Users fetchUser={fetchUser}> </Users>
      </Suspense> */}

      <Suspense fallback={<p>Friends are coming for treat.....</p>}> 
        <Friends friendsPromise={friendsPromise}> </Friends>
      </Suspense>

      <Suspense fallback={<p>Posts are Loading.......</p>}> 
        <Posts postsPromise={postsPromise}> </Posts>
      </Suspense>

      <Bangladesh></Bangladesh>
      <Counter> </Counter>

      
    <button onClick={handleClick}>Click Me</button> 
    <br />
    <br />
    <button onClick={handleClick2}>Click Me2</button>
    <br />
    <br />
    <button onClick={() => alert('Button 3 is Clicked')}>Click Me3</button>
    <br />
    <br />
    <button onClick={() => handleClick4(10)}>Click to Sum</button>


    
      <Suspense fallback={<p>Todos are coming don't scroll.........</p>}> 
        <Todos todosPromise={todosPromise}> </Todos>
      </Suspense>




        








    </>
  )
}

export default App
