import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleTodo, updateTodo, darkMode, openDetail }) {

  return (

    <div className="space-y-3">

      {todos.length === 0 && (
        <p className="text-center text-gray-400">
          Henüz görev yok
        </p>
      )}

      {todos.map((todo) => (

        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          updateTodo={updateTodo}
          darkMode={darkMode}
          openDetail={openDetail}
        />

      ))}

    </div>

  );
}

export default TodoList;