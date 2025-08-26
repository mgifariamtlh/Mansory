import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import Modal from "./Modal";

const TodoItem = ({ todo, setRefreshy, setTitle, isEditTask, editTodoData, setEditTodoData }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [closeEdit, setCloseEdit] = useState(false);
  const menuRef = useRef(null); // Referensi ke elemen menu
  const modalRef = useRef(null);

  // Fungsi untuk menampilkan atau menyembunyikan menu
  const showMenu = (event) => {
    event.stopPropagation(); // Mencegah event klik dari menyebar
    setIsMenuOpen((prev) => !prev);
    // setIsMenuOpen(true); //sama saja seperti diatas
  };

  // Efek untuk menutup menu jika klik di luar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const updateTodo = () => {
    todo.done = !todo.done;

    fetch("http://localhost:8000/todos/" + todo.id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    }).then(() => {
      console.log("todo updatedxx.");
      setRefreshy(true);
    });
  };

  const editTodo = () => {
    isEditTask(true); //ubah jadi true agar tidak dianggap input data pada header.js
    setTitle(todo.title);
    setEditTodoData(todo); // Kirim todo ke Header.js
    setIsMenuOpen(false);
    // console.log(todo);
  };

  const cancelEdit = () => {
    isEditTask(false); //ubah jadi true agar tidak dianggap input data pada header.js
    setTitle("");
    setEditTodoData(null); // Kirim todo ke Header.js
    setCloseEdit(false);
  };

  const deleteTodo = () => {
    Swal.fire({
      title: "Warning",
      text: "Apakah Anda Yakin Ingin Hapus Data Ini?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch("http://localhost:8000/todos/" + todo.id, {
          method: "DELETE",
        }).then(() => {
          // console.log("todo deleted.");
          setRefreshy(true);
          Swal.fire("Deleted!", "Data Berhasil Dihapus", "success");
        });
      }
    });
  };

  let completed = todo.done ? "checked" : "";
  let inputcheck = todo.done;
  // Cek apakah item ini yang sedang diedit
  // const isBeingEdited = editTodoData && editTodoData.id === todo.id;
  const isBeingEdited = Boolean(editTodoData?.id === todo.id); // ?. digunakan untuk mencegah error jika properti sebelum tanda ?. bernilai null atau undefined
  // console.log(editTodoData?.id);

  useEffect(() => { //Akan dieksekusi jika terjadi perubahan pada var isBeingEdited
    if (isBeingEdited) {
      setCloseEdit(true); //akan mengset var closeEdit menjadi true ketika klik edit
    } else {
      setCloseEdit(false); //akan mengset var closeEdit menjadi false untuk data yang tidak dipilih untuk diedit
    }
  }, [isBeingEdited]);

  return (
    <>
    <Modal modalRef={modalRef} />
    <li className="task">
      <label htmlFor={todo.id}>
        {/* Checkbox */}
        <input onClick={updateTodo} type="checkbox" id={todo.id} defaultChecked={inputcheck} />
        <p className={`${completed} ${isBeingEdited ? "label-edit" : ""}`}>{todo.title}</p>
      </label>

      {/* Menu */}
      <div className="settings" ref={menuRef}>
        {closeEdit ? (
          // Jika sedang edit, tampilkan ikon X untuk batal
          <i className="uil uil-times" onClick={cancelEdit}></i>
        ) : (
          // Jika tidak sedang edit, tampilkan ikon menu
          <i className="uil uil-ellipsis-h" onClick={showMenu}></i>
        )}
        <ul className={`task-menu ${isMenuOpen ? "show" : ""}`}>
          <li onClick={editTodo}>
            <i className="uil uil-pen"></i>Edit
          </li>
          <li onClick={deleteTodo}>
            <i className="uil uil-trash"></i>Delete
          </li>
          {/* <li onClick={() => modalRef.current.showModal()}>
            <i className="uil uil-search"></i>Search
          </li> */}
        </ul>
      </div>
    </li>
    </>
  );
};

export default TodoItem;

// Tambahkan onClick untuk toggle class
// <li onClick={() => console.log("Edit todo")}> 
// const TodoItem = ({ todo, setRefreshy }) => {
  
//   const updateTodo = () => {
//     todo.done = !todo.done

//     fetch("http://localhost:8000/todos/" + todo.id, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(todo)
//     }).then(() => {
//       console.log('todo updated.')
//       setRefreshy(true)
//     })
//   }

//   const deleteTodo = () => {
//     fetch("http://localhost:8000/todos/" + todo.id, {
//       method: "DELETE",
//     }).then(() => {
//       console.log('todo deleted.')
//       setRefreshy(true);
//     });
//   };

//   let completed = todo.done ? "checked" : "";
//   let inputcheck = todo.done;
//   return (
//       <li className="task">
//         <label htmlFor={todo.id}>  {/* htmlFor untuk label */}
//           <input onClick={updateTodo} type="checkbox" id={todo.id} defaultChecked={inputcheck} />
//           <p className={completed}>{todo.title}</p>  {/* Gunakan className untuk styling */}
//         </label>
//         <div className="settings">
//           <i className="uil uil-ellipsis-h"></i>
//           <ul className="task-menu">
//             <li><i className="uil uil-pen"></i>Edit</li>
//             <li><i className="uil uil-trash"></i>Delete</li>
//           </ul>
//         </div>
//       </li>
    
//       <li className={`${todo.done ? "checked" : ""}`}> 
//         <div onClick={updateTodo}>{todo.title}</div>  
//         <span className="close" onClick={deleteTodo}>x</span>
//       </li>
//     );
//   };
  
//   export default TodoItem;









// const TodoItem = () => {
//     return ( 
//         <li>Hit the gym <span className="close">x</span></li>
//     );
// }
 
// export default TodoItem;