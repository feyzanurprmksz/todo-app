import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";
import { useState } from "react";

function TodoItem({ todo, deleteTodo, toggleTodo, updateTodo, darkMode }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  

  const categoryColors = {
    work: "bg-blue-100 text-blue-600",
    education: "bg-purple-100 text-purple-600",
    personal: "bg-green-100 text-green-600"
  };

  const categoryNames = {
    work: "İş",
    education: "Eğitim",
    personal: "Kişisel"
  };

  const priorityColors = {
    low: "bg-green-200 text-green-700",
    medium: "bg-yellow-200 text-yellow-700",
    high: "bg-red-200 text-red-700"
  };

  const priorityNames = {
    low: "Düşük",
    medium: "Orta",
    high: "Yüksek"
  };

  const priorityDot = {
    low: "bg-green-500",
    medium: "bg-yellow-500",
    high: "bg-red-500"
  };

  const today = new Date();

  const deadlineDate = todo.date ? new Date(todo.date) : null;

  const diffDays = deadlineDate
    ? Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24))
    : null;

  const isPastDeadline = diffDays !== null && diffDays < 0;
  const isTodayDeadline = diffDays === 0;
  const isTomorrowDeadline = diffDays === 1;

  const handleUpdate = () => {
    updateTodo(todo.id, editText);
    setIsEditing(false);
  };

  return (

    <div
      className={`flex justify-between items-center p-4 rounded-xl shadow-sm transition-all duration-300 ${
        isPastDeadline
          ? "bg-red-100 text-red-700"
          : isTodayDeadline
          ? "bg-orange-100"
          : isTomorrowDeadline
          ? "bg-yellow-50"
          : darkMode
          ? "bg-gray-700 text-white"
          : "bg-gray-50 text-black"
      } ${todo.completed ? "opacity-50 translate-y-1" : ""}`}
    >

      <div className="flex items-center gap-3">

        {/* priority dot */}

        {todo.priority && (
          <div className={`w-2.5 h-2.5 rounded-full ${priorityDot[todo.priority]}`} />
        )}

        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />

        <div className="flex flex-col">

          {isEditing ? (
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className={`px-2 py-1 rounded border ${
                darkMode
                  ? "bg-gray-600 text-white border-gray-500"
                  : "bg-white text-black border-gray-300"
              }`}
            />
          ) : (
            <span
              className={`font-medium ${
                todo.completed
                  ? "line-through decoration-red-500 text-gray-400"
                  : ""
              }`}
            >
              {todo.text}
            </span>
          )}

          {todo.description && (
            <span className="text-xs text-gray-400 mt-1">
              {todo.description}
            </span>
          )}

          {/* kategori */}

          <div className="flex gap-2 mt-1 flex-wrap">

            <span
              className={`text-xs px-2 py-1 rounded-full ${categoryColors[todo.category]}`}
            >
              {categoryNames[todo.category]}
            </span>

            {/* priority badge */}

            {todo.priority && (
              <span
                className={`text-xs px-2 py-1 rounded-full ${priorityColors[todo.priority]}`}
              >
                {priorityNames[todo.priority]}
              </span>
            )}

          </div>

          {/* tarih */}

          {todo.date && (
            <span className="text-xs text-gray-400 mt-1">
              📅 {todo.date}
            </span>
          )}

          {/* deadline uyarıları */}

          {isTomorrowDeadline && (
            <span className="text-xs text-yellow-600 mt-1">
              ⚠️ Deadline yarın
            </span>
          )}

          {isTodayDeadline && (
            <span className="text-xs text-orange-600 mt-1">
              🔥 Deadline bugün
            </span>
          )}

          {isPastDeadline && (
            <span className="text-xs text-red-600 mt-1">
              ⛔ Deadline geçti
            </span>
          )}

        </div>

      </div>

      <div className="flex gap-3">

        {isEditing ? (
          <button
            onClick={handleUpdate}
            className="text-green-500 hover:scale-110 transition"
          >
            <FaCheck />
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 hover:scale-110 transition"
          >
            <FaEdit />
          </button>
        )}

        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500 hover:text-red-700 hover:scale-110 transition"
        >
          <FaTrash />
        </button>

      </div>

    </div>

  );
}

export default TodoItem;