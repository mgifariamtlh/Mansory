import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";

const TodoList = ({isRefresh, setRefresh, setTitle, isEditTask, editTodoData, setEditTodoData, filter}) => {
  const [todos, setTodos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    // memanggil API untuk mengambil data todos
    if (isRefresh) {
      fetch("http://localhost:8000/todos")
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRefresh(false)
          // ketika Rest API sukses, simpan data dari response ke dalam state lokal
          setTodos(data);
        })
        .catch((err) => {
          // setRefresh(false)
          if (err.name === "AbortError") {
            console.log("fetch aborted.");
          }
        });
    }
  }, [isRefresh, setRefresh]); //use effect akan berubah jika salah satu nilai dari parameter berubah (parameter isrefresh akan berubah ketika fungsi setrefresh dijalankan)
  
  // Reset halaman ke 1 setiap kali filter berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  // Filter data berdasarkan status
  const filteredTodos = todos.filter((s) => {
    if (filter === "pending") return !s.done;
    if (filter === "completed") return s.done;
    return true; // "all"
  });

  // BAGIAN UNTUK MENGATUR PAGINATION =====================
    // console.log(Math.ceil(filteredTodos.length / itemsPerPage));
    const totalPages = Math.ceil(filteredTodos.length / itemsPerPage); // Hitung jumlah halaman

    // Tentukan indeks awal dan akhir untuk halaman saat ini
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentTodos = filteredTodos.slice(indexOfFirstItem, indexOfLastItem);

    // Navigasi halaman
    const nextPage = () => {
      if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const prevPage = () => {
      if (currentPage > 1) setCurrentPage(currentPage - 1);
    };
  // AKHIR DARI PAGINATION =================
  
  // console.log(filteredTodos.length);
  if (currentTodos.length === 0) {
    return (
      <ul className="task-box">
        <span>You don't have any tasks here</span>
      </ul>
    );
  }

  return (
    <div>
      <ul className="task-box">
        {currentTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            setRefreshy={setRefresh}
            setTitle={setTitle}
            isEditTask={isEditTask}
            editTodoData={editTodoData}
            setEditTodoData={setEditTodoData} // Kirim ke TodoItem.js
            />
          ))}
      </ul>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={prevPage} disabled={currentPage === 1}>
            Prev
          </button>
          <span> Page {currentPage} of {totalPages} </span>
          <button onClick={nextPage} disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoList;

// <ul id="todo-list">
    //   {todos.map((todo) => (
      // <TodoItem todo={todo} setRefreshy={setRefresh} key={todo.id} setTitle={setTitle} isEditTask={isEditTask} />
    //     <TodoItem todo={todo} setRefreshy={setRefresh} key={todo.id} /> //key={todo.id}
    //   ))}
    // </ul>
    
// import { useEffect, useState } from "react";
// import TodoItem from "./TodoItem";

// const TodoList = () => {
//   const [todos, setTodos] = useState([]);

//   useEffect(() => {
//     // memanggil API untuk mengambil data todos
//     fetch("http://localhost:8000/todos")
//       .then((res) => {
//         return res.json();
//       })
//       .then((data) => {
//         // ketika Rest API sukses, simpan data dari response ke dalam state lokal
//         setTodos(data);
//       })
//       .catch((err) => {
//         if (err.name === "AbortError") {
//           console.log("fetch aborted.");
//         }
//       });
//   }, []);

//   return (
//     <ul id="todo-list">
//       {todos.map((todo) => (
//         <TodoItem todo={todo} key={todo.id} />
//       ))}
//     </ul>
//   );
// };

// export default TodoList;