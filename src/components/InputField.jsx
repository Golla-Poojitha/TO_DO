function TodoInput({ value, onChange }) {
  return (
    <input
      id='todo-input'
      type='text'
      aria-label='Todo'
      placeholder='Enter a todo'
      value={value}
      onChange={onChange}
    />
  )
}
 
export default TodoInput