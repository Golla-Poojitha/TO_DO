import { useState } from 'react'
import TodoInput from './components/InputField'
import './App.css'

function App() {
  const [todo, setTodo] = useState('')
  const [todoList, setTodoList] = useState([])
  const [editingIndex, setEditingIndex] = useState(null)

  const handleInputTyping = (e) => {
    setTodo(e.target.value)
  }

  const isDuplicateTodo = (title, excludedIndex = null) => {
    const normalizedTitle = title.trim().toLowerCase()
    return todoList.some(
      (item, index) =>
        index !== excludedIndex &&
        item.title.trim().toLowerCase() === normalizedTitle,
    )
  }

  const handleAddTodo = () => {
    if (todo.trim() === '') {
      alert('Please enter a todo')
      return
    }
    if (isDuplicateTodo(todo)) {
      alert('This todo already exists')
      return
    }
    setTodoList((currentList) => [
      ...currentList,
      { title: todo.trim(), isCompleted: false },
    ])
    setTodo('')
  }

  const handleSaveEdit = () => {
    if (todo.trim() === '') {
      alert('Please enter a todo')
      return
    }
    if (isDuplicateTodo(todo, editingIndex)) {
      alert('This todo already exists')
      return
    }
    setTodoList((currentList) =>
      currentList.map((item, index) =>
        index === editingIndex ? { ...item, title: todo.trim() } : item,
      ),
    )
    setTodo('')
    setEditingIndex(null)
  }

  const handleCancelEdit = () => {
    setTodo('')
    setEditingIndex(null)
  }

  const handleDelete = (indexToDelete) => {
    setTodoList((currentList) =>
      currentList.filter((_, index) => index !== indexToDelete),
    )
    if (editingIndex === indexToDelete) {
      handleCancelEdit()
    } else if (editingIndex !== null && editingIndex > indexToDelete) {
      setEditingIndex(editingIndex - 1)
    }
  }

  const handleToggleComplete = (indexToToggle) => {
    setTodoList((currentList) =>
      currentList.map((item, index) =>
        index === indexToToggle
          ? { ...item, isCompleted: !item.isCompleted }
          : item,
      ),
    )
  }

  const handleFormSubmit = (event) => {
    event.preventDefault()
    if (editingIndex === null) {
      handleAddTodo()
    } else {
      handleSaveEdit()
    }
  }

  const todosWithIndexes = todoList.map((item, index) => ({ item, index }))
  const activeTodos = todosWithIndexes.filter(({ item }) => !item.isCompleted)
  const completedTodos = todosWithIndexes.filter(({ item }) => item.isCompleted)

  const renderTodoTable = (title, todos, emptyMessage) => (
    <section>
      <h2>{title}</h2>
      <table className="todo-table">
        <thead>
          <tr>
            <th scope="col">Sl.NO</th>
            <th scope="col">Title</th>
            <th scope="col">Is Completed</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {todos.length === 0 ? (
            <tr>
              <td className="empty-state" colSpan={4}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            todos.map(({ item, index }, rowIndex) => (
              <tr key={index}>
                <td>{rowIndex + 1}</td>
                <td>{item.title}</td>
                <td>{item.isCompleted ? 'Yes' : 'No'}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => {
                      setTodo(item.title)
                      setEditingIndex(index)
                    }}
                  >
                    Edit
                  </button>
                  <button type="button" onClick={() => handleDelete(index)}>
                    Delete
                  </button>
                  <button type="button" onClick={() => handleToggleComplete(index)}>
                    {item.isCompleted ? 'Undo' : 'Done'}
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  )

  return (
    <main className="todo-app">
      <h1>Todo List</h1>
      <form className="todo-form" onSubmit={handleFormSubmit}>
        <TodoInput value={todo} onChange={handleInputTyping} />
        {editingIndex === null ? (
          <button type="submit">Add Todo</button>
        ) : (
          <>
            <button type="submit">Save</button>
            <button type="button" onClick={handleCancelEdit}>
              Cancel
            </button>
          </>
        )}
      </form>
      {renderTodoTable('Todo List', activeTodos, 'No active todos.')}
      {renderTodoTable('Completed Todos', completedTodos, 'No completed todos.')}
    </main>
  )
}

export default App