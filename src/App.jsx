import { useState, useEffect } from "react"
import "./App.css"

function App() {

    const [todos, setTodos] = useState(
        JSON.parse(localStorage.getItem("todos") || "[]")
    )

    const [todoInp, setTodoInp] = useState("")
    const [editIndex, setEditIndex] = useState(-1)

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos))
    }, [todos])

    function addTodo() {
        let todo = todoInp.trim()

        if (todo !== "") {

            if (editIndex === -1) {
                setTodos([...todos, todo])
            } else {
                let updatedTodos = [...todos]
                updatedTodos[editIndex] = todo

                setTodos(updatedTodos)
                setEditIndex(-1)
            }

            setTodoInp("")
        }
    }

    function editTodo(index) {
        setTodoInp(todos[index])
        setEditIndex(index)
    }

    function deleteTodo(index) {
        setTodos(todos.filter((todo, i) => i !== index))

        if (editIndex === index) {
            setEditIndex(-1)
            setTodoInp("")
        } else if (editIndex > index) {
            setEditIndex(editIndex - 1)
        }
    }

    return (
        <div className="todo-container">

            <h1>Todo List</h1>

            <div className="input-area">

                <input
                    type="text"
                    placeholder="Enter your todo"
                    value={todoInp}
                    onChange={(e) => setTodoInp(e.target.value)}
                />

                <button onClick={addTodo}>
                    {editIndex === -1 ? "Add Todo" : "Edit Todo"}
                </button>

            </div>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        {todo}

                        <button onClick={() => editTodo(index)}>
                            Edit
                        </button>

                        <button onClick={() => deleteTodo(index)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default App
