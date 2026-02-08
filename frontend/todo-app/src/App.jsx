import { useState, useEffect } from 'react'
import { CreateTodo } from './components/CreateTodo'
import { Todos } from './components/Todos'
import { fetchTodos } from './components/api/fetchTodos'



function App() {

  const [todos, setTodos] = useState([]);


 async function toggleTodo(id) {
    await fetch(`http://localhost:3000/completed`, {
        method: "PUT",
        body: JSON.stringify({
        id
        }),
        headers: {
            "Content-Type": "application/json"
        }
    });
 
  await  loadTasks();

  
}




async function loadTasks(){
    const res = await fetchTodos();
    setTodos(res);
  }

  useEffect(()=>{
    loadTasks();

  },[]);




  return (
    <div>
      <CreateTodo loadTasks={loadTasks} />
      <Todos todos={todos} toggleTodo={toggleTodo} />
    </div>
  )
}

export default App;
