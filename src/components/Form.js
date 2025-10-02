"use client"
import { useState } from "react"
import React from 'react'

const Form = () => {

    const[todoObject, setTodoObject] = useState({
        title: "",
        completed: false
    });

    const handleChange = (event) => {
        console.log(event.target.name)
        if (event.target.type === "completed") {
            setTodoObject({
                ...todoObject, completed: event.target.checked})
        return;
        }
        setTodoObject({
            ...todoObject, [event.target.name]: event.target.value
        })
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(todoObject)
        //check if there are todos in local storage in array 
        const localStorageTodos = localStorage.getItem("todos");
        if (!todoObject.title) {
            alert("Please enter a todo")
            return;
        }
        const todoWithId = {
            ...todoObject, id: Date.now().toString()
        }
        if (localStorageTodos) {
            localStorage.setItem("todos", JSON.stringify([...JSON.parse(localStorageTodos), todoWithId]))
        } else {
            localStorage.setItem("todos", JSON.stringify([todoWithId]))
        }
    }


  return (
    <div>
        <form onSubmit={handleSubmit} className="p-4" action="">
          <label htmlFor="title">Todo</label>
          <input onChange={handleChange} 
          value={todoObject.title}
          className="border border-gray-300 p-2 ml-4" 
          type="text" id="title" 
          placeholder="Add a new todo" 
          name="title" />

          <label htmlFor="completed" className="ml-4">Completed</label>
          <input onChange={handleChange} 
          checked={todoObject.completed}
          className="ml-4" 
          type="checkbox" 
          id="completed" 
          name="completed" />

            <button onClick={handleSubmit} className="bg-blue-500 text-white p-2 ml-4 rounded" type="submit">Add Todo</button>
        </form>
    </div>
  )
}

export default Form