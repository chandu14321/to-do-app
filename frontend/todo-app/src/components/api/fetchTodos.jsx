export async function fetchTodos() {


 const res =await fetch("http://localhost:3000/tasks")
const json = await res.json();
return json.tasks;
}