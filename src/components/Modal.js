import { useRef, useState } from "react";

const Modal = ({modalRef}) => {
//   const modalRef = useRef(null);
  const [search, setSearch] = useState("");

  // Data Contoh
  const data = ["React", "Tailwind", "DaisyUI", "JavaScript", "Node.js"];
  
  // Filter Data
  const filteredData = data.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Button untuk membuka modal */}
      {/* <button className="btn" onClick={() => modalRef.current.showModal()}>
        Open Modal
      </button> */}

      {/* Modal Box */}
      <dialog id="my_modal_1" className="modal" ref={modalRef}>
        <div className="modal-box">
          <h3 className="text-lg font-bold">Search Data</h3>

          {/* Input Search */}
          <input
            type="text"
            placeholder="Search..."
            className="input input-bordered w-full mt-3"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Modal Action */}
          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-outline btn-error">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Modal;


{/* <ul className="mt-4">
{filteredData.length > 0 ? (
    filteredData.map((item, index) => (
    <li key={index} className="p-2 border-b">{item}</li>
    ))
) : (
    <p className="text-gray-500">No results found</p>
)}
</ul> */}