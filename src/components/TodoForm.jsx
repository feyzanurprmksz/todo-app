import { useState } from "react";

function TodoForm({ addTodo, darkMode }) {

  const [text, setText] = useState("");
  const [category, setCategory] = useState("work");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    addTodo(text, category, date, description, priority);

    setText("");
    setDate("");
    setDescription("");
    setPriority("low");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-6">

      <input
        type="text"
        placeholder="Yeni bir görev ekle..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={`px-4 py-2 rounded-xl border focus:outline-none ${
          darkMode
            ? "bg-gray-700 text-white border-gray-600"
            : "bg-white text-black border-gray-200"
        }`}
      />

      <textarea
        placeholder="Görev notu..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={`px-3 py-2 rounded-lg border ${
          darkMode
            ? "bg-gray-700 text-white border-gray-600"
            : "bg-white text-black"
        }`}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className={`px-3 py-2 rounded-lg border ${
          darkMode
            ? "bg-gray-700 text-white border-gray-600"
            : "bg-white text-black"
        }`}
      >
        <option value="work">İş</option>
        <option value="education">Eğitim</option>
        <option value="personal">Kişisel</option>
      </select>

      {/* PRIORITY */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className={`px-3 py-2 rounded-lg border ${
          darkMode
            ? "bg-gray-700 text-white border-gray-600"
            : "bg-white text-black"
        }`}
      >
        <option value="low">🟢 Düşük</option>
        <option value="medium">🟡 Orta</option>
        <option value="high">🔴 Yüksek</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className={`px-3 py-2 rounded-lg border ${
          darkMode
            ? "bg-gray-700 text-white border-gray-600"
            : "bg-white text-black"
        }`}
      />

      <button className="w-full bg-gradient-to-r from-[#FEA38E] to-[#f97316] text-white py-2 rounded-xl">
        Add Task
      </button>

    </form>
  );
}

export default TodoForm;