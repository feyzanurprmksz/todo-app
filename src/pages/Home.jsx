import { useState, useEffect } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

function Home() {

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("newest");
  const [showSuccess, setShowSuccess] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const addTodo = (text, category, date, description, priority) => {

    const newTodo = {
      id: Date.now(),
      text,
      category,
      date,
      description,
      priority,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setShowModal(false);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {

  const updatedTodos = todos.map(todo => {
    if (todo.id === id) {

      if (!todo.completed) {
        setShowSuccess(true);

        setTimeout(() => {
          setShowSuccess(false);
        }, 2000);
      }

      return { ...todo, completed: !todo.completed };
    }

    return todo;
  });

  setTodos(updatedTodos);
};

  const updateTodo = (id, newText) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  const filteredTodos = todos
    .filter(todo => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    })
    .filter(todo =>
      todo.text.toLowerCase().includes(search.toLowerCase())
    );

  let sortedTodos = [...filteredTodos];

  if (sortType === "newest") {
    sortedTodos.sort((a, b) => b.id - a.id);
  }

  if (sortType === "oldest") {
    sortedTodos.sort((a, b) => a.id - b.id);
  }

  if (sortType === "deadline") {
    sortedTodos.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  const totalCount = todos.length;
  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  const progress =
    totalCount === 0
      ? 0
      : Math.round((completedCount / totalCount) * 100);

  return (

  <>

  {showSuccess && (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg animate-bounce z-50">
      🎉 Harika! Bir görev daha tamamlandı
    </div>
  )}

  <div
    className={`p-10 rounded-2xl shadow-xl max-w-3xl w-full ${
      darkMode
        ? "bg-gray-800 text-white"
        : "bg-white/90 text-black"
    }`}
  >

    {/* HEADER */}

    <div className="flex justify-between items-center mb-6">

      <h1 className="text-3xl font-bold text-[#FEA38E]">
        Görevlendirme
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm"
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>

    </div>

    {/* DASHBOARD */}

    <div className="grid grid-cols-3 gap-3 mb-6 text-center">

      <div className={`${darkMode ? "bg-[#4a2c25]" : "bg-[#FDE4DD]"} rounded-lg py-3`}>
        <p className="text-lg font-semibold">{totalCount}</p>
        <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} text-xs`}>
          Toplam
        </p>
      </div>

      <div className={`${darkMode ? "bg-yellow-900" : "bg-yellow-100"} rounded-lg py-3`}>
        <p className="text-lg font-semibold">{activeCount}</p>
        <p className="text-xs">Aktif</p>
      </div>

      <div className={`${darkMode ? "bg-green-900" : "bg-green-100"} rounded-lg py-3`}>
        <p className="text-lg font-semibold">{completedCount}</p>
        <p className="text-xs">Tamamlanan</p>
      </div>

    </div>

    {/* PROGRESS */}

    <div className="mb-6">

      <div className="flex justify-between text-xs mb-1">

        <span className={`${darkMode ? "text-gray-300" : "text-gray-500"}`}>
          İlerleme Durumu
        </span>

        <span className="text-[#FEA38E] font-semibold">
          %{progress}
        </span>

      </div>

      <div className={`w-full rounded-full h-2 ${
        darkMode ? "bg-gray-600" : "bg-gray-200"
      }`}>

        <div
          className="bg-[#FEA38E] h-2 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        ></div>

      </div>

    </div>

    {/* SEARCH + SORT */}

    <div className="flex gap-3 mb-6">

      <div className="relative flex-1">

        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          🔍
        </span>

        <input
          type="text"
          placeholder="Görev ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`w-full pl-9 pr-3 py-2 rounded-xl border text-sm ${
            darkMode
              ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              : "bg-white border-gray-200 text-black placeholder-gray-400"
          }`}
        />

      </div>

      <div className="relative">

        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          ⇅
        </span>

        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
          className={`pl-8 pr-6 py-2 rounded-xl border text-sm appearance-none ${
            darkMode
              ? "bg-gray-700 border-gray-600 text-white"
              : "bg-white border-gray-200 text-black"
          }`}
        >
          <option value="newest">En Yeni</option>
          <option value="oldest">En Eski</option>
          <option value="deadline">Tarihe Göre</option>
        </select>

      </div>

    </div>

    {/* ADD TASK */}

    <button
      onClick={() => setShowModal(true)}
      className="w-full bg-gradient-to-r from-[#FEA38E] to-[#f97316] text-white py-3 rounded-xl mb-6"
    >
      + Yeni Görev Ekle
    </button>

    <TodoList
      todos={sortedTodos}
      deleteTodo={deleteTodo}
      toggleTodo={toggleTodo}
      updateTodo={updateTodo}
      darkMode={darkMode}
    />

    {/* FILTER */}

    <div className="flex gap-3 mt-6">

      <button
        onClick={() => setFilter("all")}
        className={`flex-1 py-2 rounded-lg transition ${
          filter === "all"
            ? "bg-[#FEA38E] text-white"
            : darkMode
            ? "bg-gray-700 hover:bg-gray-600 text-white"
            : "bg-gray-100 hover:bg-gray-200"
        }`}
      >
        Tümü
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`flex-1 py-2 rounded-lg transition ${
          filter === "active"
            ? "bg-[#FEA38E] text-white"
            : darkMode
            ? "bg-gray-700 hover:bg-gray-600 text-white"
            : "bg-gray-100 hover:bg-gray-200"
        }`}
      >
        Aktif
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`flex-1 py-2 rounded-lg transition ${
          filter === "completed"
            ? "bg-[#FEA38E] text-white"
            : darkMode
            ? "bg-gray-700 hover:bg-gray-600 text-white"
            : "bg-gray-100 hover:bg-gray-200"
        }`}
      >
        Tamamlanan
      </button>

    </div>

    {/* MODAL */}

    {showModal && (

      <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">

        <div className={`${darkMode ? "bg-gray-800 text-white" : "bg-white"} p-6 rounded-xl w-[420px] shadow-lg`}>

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-lg font-semibold">
              Yeni Görev
            </h2>

            <button
              onClick={() => setShowModal(false)}
              className="text-gray-500"
            >
              ✕
            </button>

          </div>

          <TodoForm addTodo={addTodo} darkMode={darkMode} />

        </div>

      </div>

    )}

  </div>

  </>

);

}

export default Home;