import { useState } from "react";
import Swal from "sweetalert2";
import TodoList from "./TodoList";

const Header = ({ setRefreshx, isRefresh }) => {
  const [title, setTitle] = useState("");
  const [edit, isEditTask] = useState(false); //edittask yg nantinya berfungsi untuk membandingkan apakah data yg ada ditag input data yg ingin diedit atau yg mau ditambahkan
  const [editTodoData, setEditTodoData] = useState(null); // Menyimpan data todo yang akan diedit
  const [filter, setFilter] = useState("all");
  const [serach, setSearch] = useState(""); //untuk search data

  var submit = "" //isi dari teks button Add / Edit
  if(!edit){
    submit = "Add"; // Set tulisan button menjadi add ketika tambah data
  }else{
    submit = "Edit"; // Set tulisan button menjadi edit ketika edit data
  }

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  // fungsi untuk menambah data todo melalui API ketika tombol "Add" di klik
  const addTodo = () => {
    
	  // const newTodo = {title, done: false}
    if(title === ""){
      Swal.fire("Warning !", "Harap title diisi", "warning");
    }else{
      //Kondisi Untuk Insert data
      if(!edit){
        fetch("http://localhost:8000/todos")
        .then((res) => res.json())
        .then((todos) => {
          const maxId = todos.length > 0 ? Math.max(...todos.map(todo => todo.id)) : 0; // Ambil ID terbesar
          const newId = (maxId + 1).toString();; // ID baru = max ID + 1
    
          const newTodo = {
            id: newId, // Set ID manual agar tetap berurutan
            title: title,
            done: false
          };
    
          // Insert data baru dengan ID berurutan
          fetch("http://localhost:8000/todos", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(newTodo)
          }).then(() => {
            // ketika sukses menambah data, reset form dengan mengeset state title menjadi empty string 
            setTitle(""); // Reset input
            setRefreshx(true); // Refresh tampilan
    
            setTimeout(() => {
              Swal.fire("Success!", "Berhasil Menambahkan Task Baru", "success");
            }, 500);
          });
        })
        .catch((err) => {
          console.error("Error fetching todos:", err);
        });
      }else{
        //Kondisi ketika update title
        const updatedListTodo  = {title, done:editTodoData.done}
        fetch("http://localhost:8000/todos/" + editTodoData.id, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedListTodo),
        }).then(() => {
          // console.log("todo updated.");
          setRefreshx(true);
          isEditTask(false);
          setTitle("");
          setEditTodoData(null);
        });
        setTimeout(() => {
          Swal.fire("Success!", "Data Berhasil Diedit", "success");
        }, 500)
      }
    }
  }

  const clearAll = () => {
    Swal.fire({
      title: "Warning",
      text: "Apakah Anda Yakin Ingin Menghapus Semua Daftar Task?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch("http://localhost:8000/todos")
        .then((response) => response.json())
        .then((todos) => {
          const deleteRequests = todos.map((todo) =>
            fetch(`http://localhost:8000/todos/${todo.id}`, {
              method: "DELETE",
            })
          );
          return Promise.all(deleteRequests);
        })
        .then(() => {
          setTimeout(() => {
            alert('Semua daftar list task telah dihapus.')
          }, 500)
          setRefreshx(true);
        });
      }
    });
  };

  return (
    <div>
    <div className="text-center font-bold text-white text-2xl mb-4">
      Todo App<br />Create By - mgifariamtlh
    </div>
    <div className="wrapper">
      <div className="task-input">
        <i className="fi fi-rr-to-do icon-size"></i>
        <input type="text" value={title}  onChange={(e) => setTitle(e.target.value)} placeholder="Add a new task"/>
        <button onClick={addTodo} className="add-btn">{submit}</button>
        {/* <button onClick={addTodo} className="add-btn">{submit}</button> */}
      </div>
      <div className="controls">
        <div className="filters">
          <span className={filter === "all" ? "active" : ""} id="all" onClick={() => handleFilterChange("all")}>All</span>
          <span className={filter === "pending" ? "active" : ""} id="pending" onClick={() => handleFilterChange("pending")}>Pending</span>
          <span className={filter === "completed" ? "active" : ""} id="completed" onClick={() => handleFilterChange("completed")}>Completed</span>
        </div>
        <button onClick={clearAll} className="clear-btn">Clear All</button>
      </div>
      <TodoList
        setRefresh={setRefreshx}
        isRefresh={isRefresh}
        setTitle={setTitle} // Kirim fungsi untuk mengset title yang ingin diedit pada tag input text
        isEditTask={isEditTask}
        editTodoData={editTodoData} //boolean
        setEditTodoData={setEditTodoData} // Kirim fungsi untuk edit
        filter={filter}
      />
      {/* <ul className="task-box"></ul> */}
    </div>
    </div>
  );
};

export default Header;
// fetch('http://localhost:8000/todos', {
//   method: 'POST',
//   headers: {
//       "Content-Type": "application/json"
//   },
//   body: JSON.stringify(newTodo)
// }).then(() => {
// // ketika sukses menambah data, reset form dengan mengeset state title menjadi empty string 
// setTitle("") 
// setRefreshx(true)

// setTimeout(() => {
// Swal.fire("Success!", "Berhasil Menambahkan Task Baru", "success");
// }, 500)
// });

//ISI RETURN SEBELUMNYA
// <div id="todo-header" className="header">
    //   <h2>Todo List App</h2>
	  // <input 
		//   type="text"
		//   value={title}
		//   onChange={(e) => setTitle(e.target.value)}
	  // />
    //   <span className="add-button" onClick={addTodo}>Add</span>
    // </div>

/* <button onClick="{addTodo}" className="clear-btn" style="
    border: none;
    opacity: 0.6;
    outline: none;
    color: #fff;
    cursor: pointer;
    font-size: 13px;
    padding: 7px 13px;
    border-radius: 4px;
    letter-spacing: 0.3px;
    pointer-events: none;
    transition: transform 0.25s ease;
    background: linear-gradient(135deg, #00f4ff 0%, #2400ff 100%);
    margin: 0px;
    height: 100%;
    width: 17%;
">Add</button> */
 
// export default Header;