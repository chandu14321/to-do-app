import { useState } from 'react'

export function CreateTodo({ loadTasks }) {

  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      marginTop: 40
    }}>

      <div style={{
        width: 400,
        padding: 25,
        borderRadius: 12,
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        backgroundColor: "#ffffff"
      }}>

        <h2 style={{ marginBottom: 20 }}>Create Todo</h2>

        <input
          type="text"
          placeholder="Title"
          onChange={(e) => settitle(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            marginBottom: 15,
            borderRadius: 8,
            border: "1px solid #ddd",
            fontSize: 16
          }}
        />

        <input
          type="text"
          placeholder="Description"
          onChange={(e) => setdescription(e.target.value)}
          style={{
            width: "100%",
            padding: 12,
            marginBottom: 20,
            borderRadius: 8,
            border: "1px solid #ddd",
            fontSize: 16
          }}
        />

        <button
          onClick={async () => {
            await fetch("http://localhost:3000/add", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ title, description })
            });

            loadTasks();
            settitle("");
            setdescription("");
          }}
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 8,
            border: "none",
            backgroundColor: "#4CAF50",
            color: "white",
            fontSize: 16,
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Create Todo
        </button>

      </div>
    </div>
  );
}
