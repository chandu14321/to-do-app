export function Todos({ todos, toggleTodo }) {

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: 30,
      gap: 15
    }}>

      {todos?.map(todo => (

        <div
          key={todo._id}
          style={{
            width: 400,
            padding: 20,
            borderRadius: 12,
            boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
            backgroundColor: "#fff"
          }}
        >

          <h3 style={{
            margin: 0,
            textDecoration: todo.completed ? "line-through" : "none"
          }}>
            {todo.title}
          </h3>

          <p style={{
            margin: "8px 0 16px",
            color: "#555"
          }}>
            {todo.description}
          </p>

          <button
            onClick={() => toggleTodo(todo._id)}
            style={{
              padding: "8px 14px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              backgroundColor: todo.completed ? "#999" : "#2196F3",
              color: "white",
              fontWeight: 600
            }}
          >
            {todo.completed ? "Completed" : "Mark Complete"}
          </button>

        </div>
      ))}

    </div>
  );
}
