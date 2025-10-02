"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTodos = () => {
      const localStorageTodos = localStorage.getItem("todos");
      if (localStorageTodos) {
        setTodos(JSON.parse(localStorageTodos));
      }
      setIsLoading(false);
    }
    loadTodos()
  }, []);

const handleDeleteTodo = (id) => {
  const filteredTodos = todos.filter((todo) => todo.id !== id);
  setTodos(filteredTodos);
  localStorage.setItem("todos", JSON.stringify(filteredTodos)); 
}

const handleToggleComplete = (id) => {
  const updatedTodos = todos.map((todo) => {
    if (todo.id === id) {
      return {...todo, completed: !todo.completed};
    }
    return todo;
  });
  setTodos(updatedTodos);
  localStorage.setItem("todos", JSON.stringify(updatedTodos));
} 
  return (
    <div>
      {isLoading ? <p>Loading...</p> : null}
       {!isLoading && todos.length === 0 ? <p>No todos found</p> : null}
       {
        todos.length > 0 ? (
          <ul>
          {todos.map((todo) => (
              <li key={todo.id}>
                {todo.title} - {todo.completed ? "Completed" : "Not Completed"}
                <button onClick={() => handleDeleteTodo(todo.id)}>Delete todo</button>
                <button onClick={() => handleToggleComplete(todo.id)}>
                  {todo.completed ? "Mark as Incomplete" : "Mark as Complete"}
                </button>
              </li>
          ))}
        </ul>
      ) : null}
</div>
  );
}
